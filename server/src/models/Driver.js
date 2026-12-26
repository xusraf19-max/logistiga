import mongoose from 'mongoose';

export const DRIVER_STATUSES = ['Available', 'On Route', 'Off Duty', 'On Leave'];

const driverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Haydovchi ismi majburiy'],
      trim: true
    },
    phone: {
      type: String,
      required: [true, 'Telefon raqami majburiy'],
      trim: true
    },
    licenseNumber: {
      type: String,
      required: [true, 'Haydovchilik guvohnomasi majburiy'],
      unique: true,
      uppercase: true,
      trim: true
    },
    experienceYears: {
      type: Number,
      required: [true, 'Tajriba yili majburiy'],
      min: 0,
      max: 60
    },
    vehicleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      default: null
    },
    workStatus: {
      type: String,
      enum: DRIVER_STATUSES,
      default: 'Available'
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 1,
      max: 5
    },
    completedTrips: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  {
    timestamps: true
  }
);

driverSchema.index({ name: 'text', phone: 'text', licenseNumber: 'text' });

export const Driver = mongoose.model('Driver', driverSchema);
