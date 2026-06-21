const GRADE_POINTS = {
  A: 10,
  B: 8,
  C: 6,
  D: 4,
  F: 2,
};

export default function GradePill({ grade }) {
  return (
    <div className="flex items-center gap-2">
      <span className="px-2 py-1 rounded bg-ink-800">
        {grade}
      </span>

      <span className="text-xs text-gold-400">
        {GRADE_POINTS[grade]} XP
      </span>
    </div>
  );
}