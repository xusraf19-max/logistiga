import { WebSocketServer } from 'ws';
import { verifyToken } from '../utils/jwt.js';
import { Notification } from '../models/Notification.js';
import { Order } from '../models/Order.js';
import { interpolateCoords } from '../utils/geo.js';

let wss = null;
let simulatorTimer = null;

export function initWebSocket(httpServer) {
  wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws, req) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const token = url.searchParams.get('token');
      if (token) {
        const decoded = verifyToken(token);
        ws.clientMeta = { userId: decoded.sub, role: decoded.role };
      } else {
        ws.clientMeta = { userId: null, role: 'guest' };
      }
    } catch {
      ws.clientMeta = { userId: null, role: 'guest' };
    }

    ws.send(
      JSON.stringify({
        event: 'connected',
        data: { message: 'Real-time tracking ulanishi faol', timestamp: new Date().toISOString() }
      })
    );
  });

  startTrackingSimulator();
  return wss;
}

export function broadcastEvent(event, data, target = { role: 'all', userId: null }) {
  if (!wss) return;
  const payload = JSON.stringify({ event, data, timestamp: new Date().toISOString() });

  for (const client of wss.clients) {
    if (client.readyState !== 1) continue;
    const meta = client.clientMeta || {};

    if (target.role === 'all') {
      client.send(payload);
      continue;
    }

    if (meta.role === 'admin' && (target.role === 'admin' || !target.userId)) {
      client.send(payload);
      continue;
    }

    if (target.userId && meta.userId === String(target.userId)) {
      client.send(payload);
    }
  }
}

export async function createAndBroadcastNotification({
  targetRole = 'admin',
  userId = null,
  title,
  message,
  type = 'system',
  orderId = null,
  orderCode = null
}) {
  const notification = await Notification.create({
    targetRole,
    userId,
    title,
    message,
    type,
    orderId,
    orderCode
  });

  broadcastEvent(
    'notification:new',
    notification,
    targetRole === 'admin' ? { role: 'admin' } : { role: targetRole, userId }
  );

  return notification;
}

function startTrackingSimulator() {
  if (simulatorTimer) clearInterval(simulatorTimer);

  simulatorTimer = setInterval(async () => {
    try {
      const activeOrders = await Order.find({
        status: 'In Transit',
        progressPercent: { $lt: 95 }
      }).limit(10);

      for (const order of activeOrders) {
        const nextProgress = Math.min(95, (order.progressPercent || 25) + 3);
        const nextCoords = interpolateCoords(
          order.originCoords,
          order.destinationCoords,
          nextProgress
        );

        order.progressPercent = nextProgress;
        order.currentCoords = {
          lat: nextCoords.lat,
          lng: nextCoords.lng,
          updatedAt: new Date()
        };
        await order.save();

        broadcastEvent(
          'order:tracking',
          {
            orderId: order._id,
            orderCode: order.orderCode,
            progressPercent: nextProgress,
            currentCoords: order.currentCoords,
            status: order.status
          },
          { role: 'all' }
        );
      }
    } catch {
      // Ignore transient DB errors during shutdown
    }
  }, 10000);
}

export function stopWebSocket() {
  if (simulatorTimer) {
    clearInterval(simulatorTimer);
    simulatorTimer = null;
  }
  if (wss) {
    wss.close();
    wss = null;
  }
}
