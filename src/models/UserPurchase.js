const mongoose = require('mongoose');

const userPurchaseSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    courseVersionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CourseVersion',
      required: true,
    },
    amountPaid: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'INR',
    },
    paymentProvider: {
      type: String,
      required: true,
    },
    providerPaymentId: {
      type: String,
      required: true,
      unique: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'completed',
    },
    purchasedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: false }
);

userPurchaseSchema.index(
  { userId: 1, courseVersionId: 1 },
  { unique: true }
);

module.exports = mongoose.model('UserPurchase', userPurchaseSchema);