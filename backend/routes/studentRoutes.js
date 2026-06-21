const express = require('express');
const router = express.Router();
const {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
  getStats,
} = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/auth');
const {
  validate,
  studentRules,
  studentUpdateRules,
} = require('../middleware/validators');

// All student routes require authentication
router.use(protect);

router.get('/', getStudents);
router.get('/stats/overview', getStats);
router.get('/:id', getStudent);

// Mutations restricted to teachers only
router.post('/', authorize('teacher'), studentRules, validate, createStudent);
router.put('/:id', authorize('teacher'), studentUpdateRules, validate, updateStudent);
router.delete('/:id', authorize('teacher'), deleteStudent);

module.exports = router;
