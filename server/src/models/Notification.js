import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    targetRole: {
      type: String,
      enum: ['admin', 'customer', 'all'],
      default: 'admin'
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    message: {
      type: String,
      required: true,
      trim: true
    },
    type: {
      type: String,
      enum: ['order', 'tracking', 'driver', 'finance', 'system'],
      default: 'system'
    },
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      default: null
    },
    orderCode: {
      type: String,
      default: null
    },
    isRead: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

notificationSchema.index({ targetRole: 1, userId: 1, createdAt: -1 });

export const Notification = mongoose.model('Notification', notificationSchema);
