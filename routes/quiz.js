import express from 'express';
const router = express.Router();
import {
  getQuizQuestions,
  getQuizBySetNumber,
} from '../controllers/quizController.js';

router.route('/').get(getQuizQuestions);
router.get('/:set', getQuizBySetNumber); // get specific set

export default router;
