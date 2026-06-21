import { BADGE_LABELS } from './badgeCatalogue';

export function announceGamification(
  gamification,
  toast
) {
  if (!gamification) return;

  const {
    xpGained,
    leveledUp,
    newlyEarned,
  } = gamification;

  if (xpGained > 0) {
    toast.xp(
      `+${xpGained} XP gained`
    );
  }

  if (leveledUp) {
    toast.levelUp(
      '🎉 Student leveled up!'
    );
  }

  if (
    newlyEarned &&
    newlyEarned.length
  ) {
    newlyEarned.forEach((badgeKey) => {
      toast.badge(
        `🏆 Badge unlocked: ${
          BADGE_LABELS[badgeKey] ||
          badgeKey
        }`
      );
    });
  }
}