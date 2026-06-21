const User = require('../models/User');
const { generateToken } = require('../utils/jwt');

// POST /api/auth/register
const register = async (req, res, next) => {
try {
const { name, email, password, role } =
req.body;


const existing =
  await User.findOne({ email });

if (existing) {
  return res.status(409).json({
    success: false,
    message:
      'An account with this email already exists',
  });
}

const user = await User.create({
  name,
  email,
  password,
  role:
    role === 'teacher'
      ? 'teacher'
      : 'student',
});

const token =
  generateToken(user);

res.status(201).json({
  success: true,
  message:
    'Registration successful',
  token,
  user: user.toSafeObject(),
});


} catch (err) {
next(err);
}
};

// POST /api/auth/login
const login = async (
req,
res,
next
) => {
try {
const {
email,
password,
} = req.body;


const user =
  await User.findOne({
    email,
  }).select('+password');

if (!user) {
  return res.status(401).json({
    success: false,
    message:
      'Invalid email or password',
  });
}

const isMatch =
  await user.comparePassword(
    password
  );

if (!isMatch) {
  return res.status(401).json({
    success: false,
    message:
      'Invalid email or password',
  });
}

const token =
  generateToken(user);

res.status(200).json({
  success: true,
  message:
    'Login successful',
  token,
  user: user.toSafeObject(),
});


} catch (err) {
next(err);
}
};

// GET /api/auth/me
const getMe = async (
req,
res,
next
) => {
try {
res.status(200).json({
success: true,
user:
req.user.toSafeObject(),
});
} catch (err) {
next(err);
}
};

module.exports = {
register,
login,
getMe,
};
