import express from 'express';
import { isAuthenticatedUser } from '../middlewares/auth.js';
import {
  registerUser,
  getAllUsers,
  getUserById,
  loginUser,
  logout,
} from '../controllers/authControllers.js';
const router = express.Router();

router.route('/register').post(registerUser);
router.route('/').get(isAuthenticatedUser, getAllUsers);
router.route('/login').post(loginUser);
router.route('/logout').get(logout);
router.route('/:id').get(getUserById);

export default router;
