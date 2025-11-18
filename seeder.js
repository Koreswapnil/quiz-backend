import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { quizSet } from './data/quizSet.js';
import QuizSet from './models/quizSet.js';
import { connectDB } from './config/dbConnect.js';

dotenv.config({ path: 'backend/config/config.env' });
connectDB();

const importData = async () => {
  try {
    await QuizSet.insertMany(
      quizSet.map((set) => ({
        questions: set,
      }))
    );

    console.log('Quiz inserted!');
    process.exit(0); // ✅ Success exit
  } catch (err) {
    console.error(err);
    process.exit(1); // ❌ Error exit
  }
};

importData();
