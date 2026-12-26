import mongoose from 'mongoose';

export const VEHICLE_TYPES = ['Truck', 'Van', 'Refrigerated', 'Flatbed', 'Container'];
export const VEHICLE_STATUSES = ['Active', 'Maintenance', 'Repair', 'Out of Service'];

const vehicleSchema = new mongoose.Schema(
  {
    model: {
      type: String,
      required: [true, 'Mashina modeli majburiy'],
      trim: true
    },
    plateNumber: {
      type: String,
      required: [true, 'Davlat raqami majburiy'],
      unique: true,
      uppercase: true,
      trim: true
    },
    type: {
      type: String,
      enum: VEHICLE_TYPES,
      required: true,
      default: 'Truck'
    },
    capacityKg: {
      type: Number,
      required: [true, 'Yuk ko‘tarish imkoniyati majburiy'],
      min: 100
    },
    techStatus: {
      type: String,
      enum: VEHICLE_STATUSES,
      default: 'Active'
    },
    year: {
      type: Number,
      default: 2023
    },
    fuelType: {
      type: String,
      enum: ['Diesel', 'Electric', 'Hybrid', 'Petrol', 'CNG'],
      default: 'Diesel'
    },
    mileageKm: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  {
    timestamps: true
  }
);

vehicleSchema.index({ model: 'text', plateNumber: 'text' });

export const Vehicle = mongoose.model('Vehicle', vehicleSchema);
