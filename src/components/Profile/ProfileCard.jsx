export default function ProfileCard({
  name,
  age,
  level,
  stars,
  streak,
  dailyGoal,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">
            👧 {name}
          </h2>

          <p className="mt-2">
            🎂 Age: {age} Years
          </p>

          <p>
            ⭐ Level: {level}
          </p>

          <p>
            🔥 {streak} Day Streak
          </p>

          <p>
            🏆 {stars} Stars
          </p>

          <p className="mt-3 font-semibold text-sky-600">
            Today's Goal: Complete {dailyGoal} Activities
          </p>
        </div>

        <button className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-3 rounded-xl">
          Edit Profile
        </button>
      </div>
    </div>
  );
}