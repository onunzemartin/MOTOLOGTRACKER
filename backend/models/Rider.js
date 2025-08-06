const mongoose = require('mongoose');

const riderSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    paymentDuration: {
      type: String, // e.g., "12 Months", "52 Weeks"
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    paymentMode: {
      type: String,
      enum: ['daily', 'weekly', 'monthly'],
      required: true,
    },
    installmentAmount: {
      type: Number,
      required: true,
    },
    notes: {
      type: String,
    },
    paymentReceiptUrl: {
      type: String,
    },
    profilePictureUrl: {
      type: String,
    },
    status: {
      type: String,
      enum: ['active', 'suspended', 'completed'],
      default: 'active',
    },
    isAdmin: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Rider', riderSchema);
