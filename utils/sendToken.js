export default (user, statusCode, res) => {
  // 1. Create JWT Token
  const token = user.getJwtToken();

  // 2. Cookie Options
  const options = {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRES_TIME * 24 * 60 * 60 * 1000
    ),
    httpOnly: true, // prevents JS access
    secure: process.env.NODE_ENV === 'production', // ❗ must be false for localhost (true only on HTTPS)
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // required for Vite cross-origin cookies
  };

  // 3. Send Cookie + User Data
  return res
    .status(statusCode)
    .cookie('token', token, options) // renamed from token → jwt (best practice)
    .json({
      token,
      _id: user._id,
      name: user.name,
      email: user.email,
    });
};
