import { useNavigate } from "react-router-dom";
export default function ActivityCard({
  emoji,
  title,
  description,
  completed,
  onComplete,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">
            {emoji} {title}
          </h2>

          <p className="text-gray-500 mt-2">
            {description}
          </p>
        </div>

        <button
          onClick={onComplete}
          disabled={completed}
          className={`px-4 py-2 rounded-xl text-white transition ${
            completed
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-sky-500 hover:bg-sky-600"
          }`}
        >
          {completed ? "✅ Done" : "▶ Start"}
        </button>
      </div>
    </div>
  );
}