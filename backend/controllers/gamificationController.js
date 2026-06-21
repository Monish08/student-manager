const Student = require('../models/Student');
const { BADGE_CATALOGUE } = require('../utils/gamification');

// GET /api/gamification/leaderboard
const getLeaderboard = async (req, res, next) => {
try {
const students = await Student.find()
.sort({ points: -1 })
.limit(20)
.select(
'name grade points xp level badges'
);


const leaderboard = students.map(
  (student, index) => ({
    rank: index + 1,
    id: student._id,
    name: student.name,
    grade: student.grade,
    points: student.points,
    xp: student.xp,
    level: student.level,
    badges: student.badges,
  })
);

res.status(200).json({
  success: true,
  leaderboard,
});


} catch (err) {
next(err);
}
};

// GET /api/gamification/profile/:studentId
const getProfile = async (req, res, next) => {
try {
const student =
await Student.findById(
req.params.studentId
);


if (!student) {
  return res.status(404).json({
    success: false,
    message: 'Student not found',
  });
}

const currentLevelBaseXp =
  (student.level - 1) * 50;

const nextLevelXp =
  student.level * 50;

const progressPercent =
  Math.round(
    ((student.xp -
      currentLevelBaseXp) /
      (nextLevelXp -
        currentLevelBaseXp)) *
      100
  );

res.status(200).json({
  success: true,
  profile: {
    id: student._id,
    name: student.name,
    grade: student.grade,
    points: student.points,
    xp: student.xp,
    level: student.level,
    badges: student.badges,
    progressPercent:
      Math.max(
        0,
        Math.min(
          100,
          progressPercent
        )
      ),
  },
});


} catch (err) {
next(err);
}
};

// GET /api/gamification/badges
const getBadgeCatalogue = async (
req,
res,
next
) => {
try {
res.status(200).json({
success: true,
badges: Object.values(
BADGE_CATALOGUE
),
});
} catch (err) {
next(err);
}
};

module.exports = {
getLeaderboard,
getProfile,
getBadgeCatalogue,
};
