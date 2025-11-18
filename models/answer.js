import mongoose from 'mongoose';

const answerSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    test: {
      type: Number,
      required: true,
    },
    answers: {
      type: [mongoose.Schema.Types.Mixed], // can store string or number
      required: true,
    },
    score: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Answer = mongoose.model('Answer', answerSchema);

export default Answer;
