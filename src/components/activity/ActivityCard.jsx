export default function ActivityCard({
  emoji,
  title,
  description,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 mt-4 hover:shadow-xl transition">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">
            {emoji} {title}
          </h2>

          <p className="text-gray-500 mt-2">
            {description}
          </p>
        </div>

        <button className="bg-sky-500 text-white px-4 py-2 rounded-xl hover:bg-sky-600">
          Start →
        </button>
      </div>
    </div>
  );
}