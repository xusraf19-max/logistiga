import mongoose from 'mongoose';

export const ORDER_STATUSES = ['Pending', 'Processing', 'In Transit', 'Delivered', 'Cancelled'];

const coordSchema = new mongoose.Schema(
  {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  { _id: false }
);

const trackingEventSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ORDER_STATUSES,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    note: {
      type: String,
      default: ''
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    customerName: {
      type: String,
      required: true,
      trim: true
    },
    cargoType: {
      type: String,
      required: [true, 'Yuk turi majburiy'],
      trim: true
    },
    cargoWeightKg: {
      type: Number,
      required: [true, 'Yuk og‘irligi majburiy'],
      min: 1
    },
    originAddress: {
      type: String,
      required: [true, 'Jo‘natish manzili majburiy'],
      trim: true
    },
    originCoords: {
      type: coordSchema,
      default: () => ({ lat: 41.2995, lng: 69.2401 })
    },
    destinationAddress: {
      type: String,
      required: [true, 'Yetkazib berish manzili majburiy'],
      trim: true
    },
    destinationCoords: {
      type: coordSchema,
      default: () => ({ lat: 39.6542, lng: 66.9597 })
    },
    currentCoords: {
      lat: { type: Number, default: 41.2995 },
      lng: { type: Number, default: 69.2401 },
      updatedAt: { type: Date, default: Date.now }
    },
    progressPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    orderDate: {
      type: Date,
      default: Date.now
    },
    deliveryDate: {
      type: Date,
      required: [true, 'Yetkazib berish sanasi majburiy']
    },
    price: {
      type: Number,
      required: [true, 'Narxi majburiy'],
      min: 0
    },
    status: {
      type: String,
      enum: ORDER_STATUSES,
      default: 'Pending'
    },
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Driver',
      default: null
    },
    vehicleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      default: null
    },
    notes: {
      type: String,
      default: ''
    },
    trackingHistory: {
      type: [trackingEventSchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

orderSchema.index({ orderCode: 1 });
orderSchema.index({ customerId: 1, status: 1 });
orderSchema.index({ status: 1, orderDate: -1 });

export const Order = mongoose.model('Order', orderSchema);
