import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { connectDB } from './config/dbConnect.js';
import { notFound, errorHandler } from './middlewares/errorMiddleware.js';
const app = express();

dotenv.config({ path: './config/config.env' });

connectDB();

//Body-Parse Middleware
app.use(express.json());

// Cookie-parser Middleware
app.use(cookieParser());

app.use(
  cors({
    origin: 'https://interview-application-gray.vercel.app',
    credentials: true,
  })
);

// Import routes
import userRoutes from './routes/auth.js';
import quizRoutes from './routes/quiz.js';
import answerRoutes from './routes/answer.js';

app.use('/api/users', userRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/answers', answerRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(
    `Server started on PORT: ${process.env.PORT} in ${process.env.NODE_ENV} mode`
  );
});
