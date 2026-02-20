const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },

    // Identity
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    middleName: {
      type: String,
      trim: true,
    },

    // Contact
    phoneCountryCode: {
      type: String,
      trim: true,
    },

    phoneNumber: {
      type: String,
      trim: true,
    },

    // Location
    country: {
      type: String,
      required: true,
    },

    state: {
      type: String,
    },

    city: {
      type: String,
    },

    // Personal Info
    dateOfBirth: {
      type: Date,
    },

    occupation: {
      type: String,
    },

    highestQualification: {
      type: String,
    },

    acceptedTermsAt: {
      type: Date,
      required: true,
    },

  },
  { timestamps: true }
);

module.exports = mongoose.model('StudentProfile', studentProfileSchema);