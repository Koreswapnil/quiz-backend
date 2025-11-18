import QuizSet from '../models/quizSet.js';

export const getQuizQuestions = async (req, res) => {
  try {
    const quizSets = await QuizSet.find(); // fetch all question sets

    if (!quizSets || quizSets.length === 0) {
      return res.status(404).json({ message: 'No quiz sets found' });
    }

    res.status(200).json(quizSets);
  } catch (error) {
    console.error('Error fetching quiz:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching quiz',
    });
  }
};

export const getQuizBySetNumber = async (req, res) => {
  try {
    const setNumber = req.params.set - 1; // array index (0-based)

    const quizSets = await QuizSet.find();

    if (!quizSets || quizSets.length === 0) {
      return res.status(404).json({ message: 'No quiz sets found' });
    }

    if (!quizSets[setNumber]) {
      return res.status(404).json({ message: 'Quiz set not found' });
    }

    res.json(quizSets[setNumber].questions);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};
