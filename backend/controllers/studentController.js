const Student = require('../models/Student');
const {
GRADE_POINTS,
BADGE_CATALOGUE,
calculateLevel,
} = require('../utils/gamification');

// Helper function
function assignBadges(student) {
const badges = [];

if (student.grade === 'A') {
badges.push(BADGE_CATALOGUE.FIRST_A);
}

if (student.points >= 50) {
badges.push(BADGE_CATALOGUE.FIVE_A);
}

if (student.points >= 100) {
badges.push(BADGE_CATALOGUE.TEN_A);
}

return badges;
}

// GET /api/students
const getStudents = async (req, res, next) => {
try {
const { search, grade, page = 1, limit = 10 } = req.query;


const query = {};

if (grade) {
  query.grade = grade.toUpperCase();
}

if (search) {
  query.$text = { $search: search };
}

const pageNum = Math.max(parseInt(page, 10) || 1, 1);
const limitNum = Math.min(
  Math.max(parseInt(limit, 10) || 10, 1),
  100
);

const [students, total] = await Promise.all([
  Student.find(query)
    .sort({ points: -1 })
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum)
    .populate('createdBy', 'name email'),

  Student.countDocuments(query),
]);

res.status(200).json({
  success: true,
  count: students.length,
  total,
  page: pageNum,
  pages: Math.ceil(total / limitNum),
  students,
});


} catch (err) {
next(err);
}
};

// GET /api/students/:id
const getStudent = async (req, res, next) => {
try {
const student = await Student.findById(
req.params.id
).populate('createdBy', 'name email');


if (!student) {
  return res.status(404).json({
    success: false,
    message: 'Student not found',
  });
}

res.status(200).json({
  success: true,
  student,
});


} catch (err) {
next(err);
}
};

// POST /api/students
const createStudent = async (req, res, next) => {
try {
const { name, email, grade } = req.body;


const existing = await Student.findOne({
  email,
});

if (existing) {
  return res.status(409).json({
    success: false,
    message:
      'A student with this email already exists',
  });
}

const points =
  GRADE_POINTS[grade.toUpperCase()] || 0;

const xp = points;

const level = calculateLevel(xp);

const student = await Student.create({
  name,
  email,
  grade,
  points,
  xp,
  level,
  badges: [],
  createdBy: req.user._id,
});

student.badges = assignBadges(student);

await student.save();

res.status(201).json({
  success: true,
  message: 'Student added successfully',
  student,
});


} catch (err) {
next(err);
}
};

// PUT /api/students/:id
const updateStudent = async (req, res, next) => {
try {
const student = await Student.findById(
req.params.id
);


if (!student) {
  return res.status(404).json({
    success: false,
    message: 'Student not found',
  });
}

const { name, email, grade } = req.body;

if (email && email !== student.email) {
  const existing = await Student.findOne({
    email,
  });

  if (existing) {
    return res.status(409).json({
      success: false,
      message:
        'A student with this email already exists',
    });
  }

  student.email = email;
}

if (name) student.name = name;

if (grade) {
  student.grade = grade;

  const earnedPoints =
    GRADE_POINTS[grade.toUpperCase()] || 0;

  student.points += earnedPoints;
  student.xp += earnedPoints;
  student.level = calculateLevel(
    student.xp
  );
}

student.badges = assignBadges(student);

await student.save();

res.status(200).json({
  success: true,
  message: 'Student updated successfully',
  student,
});


} catch (err) {
next(err);
}
};

// DELETE /api/students/:id
const deleteStudent = async (req, res, next) => {
try {
const student = await Student.findById(
req.params.id
);


if (!student) {
  return res.status(404).json({
    success: false,
    message: 'Student not found',
  });
}

await student.deleteOne();

res.status(200).json({
  success: true,
  message: 'Student removed successfully',
});


} catch (err) {
next(err);
}
};

// GET /api/students/stats/overview
const getStats = async (req, res, next) => {
try {
const gradeDistribution =
await Student.aggregate([
{
$group: {
_id: '$grade',
count: { $sum: 1 },
},
},
{
$sort: { _id: 1 },
},
]);


const total =
  await Student.countDocuments();

const totalPoints =
  await Student.aggregate([
    {
      $group: {
        _id: null,
        totalPoints: {
          $sum: '$points',
        },
      },
    },
  ]);

res.status(200).json({
  success: true,
  total,
  totalPoints:
    totalPoints[0]?.totalPoints || 0,
  gradeDistribution,
});


} catch (err) {
next(err);
}
};

module.exports = {
getStudents,
getStudent,
createStudent,
updateStudent,
deleteStudent,
getStats,
};
