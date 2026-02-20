const mongoose = require('mongoose');

const courseVersionSchema = new mongoose.Schema(
  {
    version: {
      type: Number,
      required: true,
      unique: true,
    },
    isPublished: {
      type: Boolean,
      default: false,
      index: true,
    },
    publishedAt: {
      type: Date,
    },
    snapshot: {
      type: Object,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CourseVersion', courseVersionSchema);