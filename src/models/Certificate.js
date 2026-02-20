const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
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
    certificateNumber: {
      type: String,
      required: true,
      unique: true,
    },
    certificateUrl: {
      type: String,
      required: true,
    },
    issuedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: false }
);

certificateSchema.index(
  { userId: 1, courseVersionId: 1 },
  { unique: true }
);

module.exports = mongoose.model('Certificate', certificateSchema);