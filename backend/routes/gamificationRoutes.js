const express = require('express');
const router = express.Router();

const {
getLeaderboard,
getProfile,
getBadgeCatalogue,
} = require('../controllers/gamificationController');

const { protect } = require('../middleware/auth');

router.use(protect);

// Leaderboard
router.get('/leaderboard', getLeaderboard);

// Student Profile
router.get(
'/profile/:studentId',
getProfile
);

// Badge Catalogue
router.get(
'/badges',
getBadgeCatalogue
);

module.exports = router;
