import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
const router = express.Router();
import {
  saveAnswers,
  getUserAnswers,
} from '../controllers/answerControllers.js';

router.route('/').post(protect, saveAnswers).get(protect, getUserAnswers);

export default router;
