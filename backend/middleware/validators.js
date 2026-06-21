const { body, validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      details: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }

  next();
};

const registerRules = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 60 })
    .withMessage('Name must be 2-60 characters'),

  body('email')
    .isEmail()
    .withMessage('A valid email is required')
    .normalizeEmail(),

  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),

  body('role')
    .optional()
    .isIn(['teacher', 'student'])
    .withMessage('Role must be teacher or student'),
];

const loginRules = [
  body('email')
    .isEmail()
    .withMessage('A valid email is required')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required'),
];

const studentRules = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage('Name must be 2-80 characters'),

  body('email')
    .isEmail()
    .withMessage('A valid email is required')
    .normalizeEmail(),

  body('grade')
    .toUpperCase()
    .isIn(['A', 'B', 'C', 'D', 'F'])
    .withMessage('Grade must be one of A, B, C, D, F'),
];

const studentUpdateRules = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage('Name must be 2-80 characters'),

  body('email')
    .optional()
    .isEmail()
    .withMessage('A valid email is required')
    .normalizeEmail(),

  body('grade')
    .optional()
    .toUpperCase()
    .isIn(['A', 'B', 'C', 'D', 'F'])
    .withMessage('Grade must be one of A, B, C, D, F'),
];

module.exports = {
  validate,
  registerRules,
  loginRules,
  studentRules,
  studentUpdateRules,
};