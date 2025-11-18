import Answer from '../models/answer.js';

// @desc    Save or update user's answers for a test
// @route   POST /api/answers
// @access  Private
export const saveAnswers = async (req, res) => {
  try {
    const userId = req.user._id;
    const { test, answers, score } = req.body;

    if (!test || !answers) {
      return res
        .status(400)
        .json({ message: 'Test number and answers are required' });
    }

    // let existing = await Answer.findOne({ user: userId, test });

    // if (existing) {
    //   // Update answers if test already attempted
    //   existing.answers = answers;
    //   await existing.save();

    //   return res.json({
    //     message: 'Answers updated successfully',
    //     data: existing,
    //   });
    // }

    const newEntry = await Answer.create({
      user: userId,
      test,
      answers,
      score,
    });

    res.status(201).json(newEntry);
  } catch (error) {
    console.error('Save Answers Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get answers for logged-in user (all tests or specific test)
// @route   GET /api/answers?test=1
// @access  Private
export const getUserAnswers = async (req, res) => {
  try {
    const userId = req.user._id;
    const test = req.query.test;

    const filter = { user: userId };
    if (test) filter.test = Number(test);

    const answers = await Answer.find(filter);

    res.json(answers);
  } catch (error) {
    console.error('Get User Answers Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};
