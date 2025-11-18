import catchAsyncErrors from './catchAsyncErrors.js';
import User from '../models/user.js';
import jwt from 'jsonwebtoken';

//Check if user is authenticated or not
export const isAuthenticatedUser = catchAsyncErrors(async (req, res, next) => {
  const { token } = req.cookies;

  if (!token) {
    res.status(401);
    throw new Error('Login first to access this resource');
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = await User.findById(decoded.id);

  next();
});
