import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  answers: {
    type: [mongoose.Schema.Types.Mixed], // can store string or number
    required: true,
  },
});

// Each quiz set contains multiple questions
const quizSetSchema = new mongoose.Schema({
  questions: [questionSchema],
});

// Model
const QuizSet = mongoose.model('QuizSet', quizSetSchema);

export default QuizSet;
