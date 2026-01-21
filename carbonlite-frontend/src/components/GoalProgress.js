function GoalProgress({ current }) {
  const target = 100;
  const percent = Math.min((current / target) * 100, 100);

  return (
    <div>
      <p className="text-sm mb-1">
        Target: {target} kg/day
      </p>

      <div className="w-full bg-gray-200 rounded h-3">
        <div
          className="bg-green-600 h-3 rounded"
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="text-xs mt-1 text-gray-600">
        Current: {current} kg
      </p>
    </div>
  );
}

export default GoalProgress;
