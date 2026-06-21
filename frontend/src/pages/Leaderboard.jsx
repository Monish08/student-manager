import { useEffect, useState } from 'react';
import { Trophy, Medal, Loader2, Star } from 'lucide-react';
import { gamificationApi } from '../api/gamification';
import { getErrorMessage } from '../api/axios';
import { useToast } from '../context/ToastContext';

const RANK_STYLES = {
  1: 'bg-gold-500 text-ink-950',
  2: 'bg-parchment-200 text-ink-950',
  3: 'bg-amber-500 text-ink-950',
};

export default function Leaderboard() {
  const toast = useToast();

  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    gamificationApi
      .getLeaderboard()
      .then((res) => {
        setLeaderboard(res.data.leaderboard || []);
      })
      .catch((err) => {
        toast.error(getErrorMessage(err));
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const topThree = leaderboard.slice(0, 3);
  const remaining = leaderboard.slice(3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-2 mb-2">
        <Trophy size={24} className="text-gold-400" />
        <h1 className="text-2xl font-display font-semibold">
          Student Leaderboard
        </h1>
      </div>

      <p className="text-sm text-parchment-200/60 mb-8">
        Students ranked by accumulated grade points and achievements.
      </p>

      {loading ? (
        <div className="flex justify-center py-16 text-parchment-200/50">
          <Loader2 size={20} className="animate-spin mr-2" />
          Loading leaderboard...
        </div>
      ) : leaderboard.length === 0 ? (
        <div className="panel p-10 text-center text-parchment-200/50">
          No students available.
        </div>
      ) : (
        <>
          {/* TOP 3 */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {topThree.map((student) => (
              <div
                key={student.id}
                className={`panel p-5 text-center ${
                  student.rank === 1
                    ? 'ring-1 ring-gold-500/40 md:order-2'
                    : student.rank === 2
                    ? 'md:order-1'
                    : 'md:order-3'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full mx-auto mb-3 flex items-center justify-center font-bold ${
                    RANK_STYLES[student.rank]
                  }`}
                >
                  {student.rank}
                </div>

                <h3 className="font-semibold text-parchment-50">
                  {student.name}
                </h3>

                <p className="text-xs text-parchment-200/50 mt-1">
                  Grade {student.grade}
                </p>

                <p className="text-xs text-parchment-200/50">
                  Level {student.level}
                </p>

                <div className="mt-4">
                  <p className="text-xl font-semibold text-gold-400">
                    {student.points}
                  </p>

                  <p className="text-xs text-parchment-200/50">
                    Grade Points
                  </p>
                </div>

                <div className="flex justify-center gap-3 mt-4 text-xs text-parchment-200/60">
                  <span className="flex items-center gap-1">
                    <Medal size={12} />
                    {student.badgeCount}
                  </span>

                  <span className="flex items-center gap-1">
                    <Star size={12} />
                    Lv.{student.level}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* REST */}

          {remaining.length > 0 && (
            <div className="panel overflow-hidden">
              {remaining.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center gap-4 px-5 py-3 border-b border-ink-800 last:border-0"
                >
                  <span className="w-8 text-center font-mono text-parchment-200/50">
                    #{student.rank}
                  </span>

                  <div className="flex-1">
                    <p className="font-medium text-parchment-50">
                      {student.name}
                    </p>

                    <p className="text-xs text-parchment-200/50">
                      Grade {student.grade}
                    </p>
                  </div>

                  <span className="text-xs text-parchment-200/50">
                    Lv.{student.level}
                  </span>

                  <span className="flex items-center gap-1 text-xs text-parchment-200/50">
                    <Medal size={12} />
                    {student.badgeCount}
                  </span>

                  <span className="text-sm font-semibold text-gold-400 w-24 text-right">
                    {student.points} pts
                  </span>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}