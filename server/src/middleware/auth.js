import { User } from '../models/User.js';
import { verifyToken } from '../utils/jwt.js';

export async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Avtorizatsiya talab qilinadi. Tizimga kiring.'
      });
    }

    const token = authHeader.slice(7).trim();
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.sub);

    if (!user || user.status !== 'active') {
      return res.status(401).json({
        success: false,
        message: 'Foydalanuvchi topilmadi yoki faol emas.'
      });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Token yaroqsiz yoki muddati tugagan.'
    });
  }
}

export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Ushbu amal uchun ruxsatingiz yetarli emas.'
      });
    }
    next();
  };
}
