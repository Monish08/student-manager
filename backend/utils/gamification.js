const GRADE_POINTS = {
  A: 10,
  B: 8,
  C: 6,
  D: 4,
  F: 2,
};

const BADGE_CATALOGUE = {
  FIRST_A: {
    key: 'FIRST_A',
    label: 'Bright Start',
    icon: '🌟',
  },

  FIVE_A: {
    key: 'FIVE_A',
    label: 'Scholar',
    icon: '🎓',
  },

  TEN_A: {
    key: 'TEN_A',
    label: 'Academic Legend',
    icon: '👑',
  },

  LEVEL_5: {
    key: 'LEVEL_5',
    label: 'Rising Star',
    icon: '🚀',
  },

  LEVEL_10: {
    key: 'LEVEL_10',
    label: 'Elite Scholar',
    icon: '💎',
  },

  TOPPER: {
    key: 'TOPPER',
    label: 'Class Topper',
    icon: '🏆',
  },
};

function calculateLevel(xp) {
  return Math.floor(xp / 50) + 1;
}

function hasBadge(student, badgeKey) {
  return student.badges.some(
    (b) => b.key === badgeKey
  );
}

function addBadge(student, badgeKey) {
  if (hasBadge(student, badgeKey)) {
    return false;
  }

  const badge =
    BADGE_CATALOGUE[badgeKey];

  if (!badge) {
    return false;
  }

  student.badges.push({
    key: badge.key,
    label: badge.label,
    icon: badge.icon,
    earnedAt: new Date(),
  });

  return true;
}

function updateStudentGamification(
  student,
  totalAGrades = 0
) {
  const points =
    GRADE_POINTS[student.grade] || 0;

  student.points = points;

  student.xp = points * 10;

  const oldLevel = student.level || 1;

  student.level = calculateLevel(
    student.xp
  );

  const leveledUp =
    student.level > oldLevel;

  const newlyEarned = [];

  if (
    student.grade === 'A' &&
    addBadge(student, 'FIRST_A')
  ) {
    newlyEarned.push('FIRST_A');
  }

  if (
    totalAGrades >= 5 &&
    addBadge(student, 'FIVE_A')
  ) {
    newlyEarned.push('FIVE_A');
  }

  if (
    totalAGrades >= 10 &&
    addBadge(student, 'TEN_A')
  ) {
    newlyEarned.push('TEN_A');
  }

  if (
    student.level >= 5 &&
    addBadge(student, 'LEVEL_5')
  ) {
    newlyEarned.push('LEVEL_5');
  }

  if (
    student.level >= 10 &&
    addBadge(student, 'LEVEL_10')
  ) {
    newlyEarned.push('LEVEL_10');
  }

  return {
    xpGained: student.xp,
    leveledUp,
    newlyEarned,
  };
}

module.exports = {
  GRADE_POINTS,
  BADGE_CATALOGUE,
  calculateLevel,
  updateStudentGamification,
};