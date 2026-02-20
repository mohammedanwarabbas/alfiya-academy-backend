const mongoose = require('mongoose');

const quizQuestionSchema = new mongoose.Schema(
  {
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    hint: {
      type: String,
    },
    type: {
      type: String,
      enum: ['single', 'multiple', 'true-false'],
      default: 'single',
    },
    options: [
      {
        id: String,
        text: String,
      },
    ],
    correctAnswers: [String],
    orderIndex: {
      type: Number,
      required: true,
    },
  },
  { timestamps: false }
);

quizQuestionSchema.index({ quizId: 1, orderIndex: 1 });

module.exports = mongoose.model('QuizQuestion', quizQuestionSchema);