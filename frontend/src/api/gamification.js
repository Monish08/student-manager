import api from './axios';

export const gamificationApi = {
  getLeaderboard: () => api.get('/gamification/leaderboard'),
  getProfile: () => api.get('/gamification/profile'),
  getBadges: () => api.get('/gamification/badges'),
};
