import User from '../models/user.js';
import catchAsyncErrors from '../middlewares/catchAsyncErrors.js';
import sendToken from '../utils/sendToken.js';

// Register user -> /api/users/register
export const registerUser = catchAsyncErrors(async (req, res, next) => {
  const { name, email, password } = req.body;

  const user = await User.create({
    name,
    email,
    password,
  });

  //   const token = user.getJwtToken();
  //   res.status(201).json({
  //     token,
  //   });
  sendToken(user, 200, res);
});

// Login User -> /api/users/login
export const loginUser = catchAsyncErrors(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Please enter email and password');
  }

  // Find user in database
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    res.status(401);
    throw new Error('Invalid user or password');
  }

  // Check password
  const isPassworedMatched = await user.comparePassword(password);

  if (!isPassworedMatched) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  sendToken(user, 200, res);
});

// Get All Users -> /api/users
export const getAllUsers = catchAsyncErrors(async (req, res, next) => {
  const users = await User.find();

  res.status(200).json({
    users,
  });
});

// Get user by id -> /api/users/:id
export const getUserById = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(
      new ErrorHandler(`User not found with id: ${req.params.id}`, 404)
    );
  }

  res.status(200).json({
    user,
  });
});

//Logout user  => /api/v1/logout
export const logout = catchAsyncErrors(async (req, res, next) => {
  res.cookie('token', null, {
    expires: new Date(Date.now()),
    httpOnly: true,
  });
  res.status(200).json({
    message: 'Logged Out',
  });
});
