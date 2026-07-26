
export default function ProgressCard({
  completed,
  total,
}) {
  const percentage = Math.round((completed / total) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 mt-6">
      <h2 className="text-2xl font-bold text-sky-700">
        ⭐ Today's Progress
      </h2>

      <p className="mt-3 text-lg">
        {completed} of {total} activities completed
      </p>

      <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
        <div
          className="bg-green-500 h-4 rounded-full"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <p className="mt-3 font-semibold text-green-700">
        {percentage}% Complete 🎉
      </p>
    </div>
  );
}