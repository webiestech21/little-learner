export default function Header({ childName }) {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
      <h1 className="text-3xl font-bold">
        🌞 Good Morning, {childName}!
      </h1>

      <p className="mt-2 opacity-90">
        {formattedDate}
      </p>
    </header>
  );
}