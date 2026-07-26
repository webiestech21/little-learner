export default function Header({ childName }) {
  return (
    <header className="bg-white rounded-2xl shadow-md p-5">
      <h1 className="text-3xl font-bold text-sky-700">
        🌞 Good Morning, {childName}!
      </h1>

      <p className="text-gray-600 mt-2">
        Ready for today's learning adventure?
      </p>
    </header>
  );
}
