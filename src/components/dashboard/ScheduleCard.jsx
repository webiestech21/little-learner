export default function ScheduleCard({
  time,
  emoji,
  title,
  duration,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">
          {time}
        </p>

        <h3 className="text-xl font-semibold">
          {emoji} {title}
        </h3>

        <p className="text-gray-500">
          {duration}
        </p>
      </div>

      <button className="bg-sky-500 text-white px-4 py-2 rounded-lg hover:bg-sky-600">
        Start
      </button>
    </div>
  );
}