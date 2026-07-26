import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow rounded-xl p-4 mb-6">
      <div className="flex gap-6 font-semibold text-sky-700">
        <Link to="/">🏠 Home</Link>
        <Link to="/english">📖 English</Link>
        <Link to="/numbers">🔢 Numbers</Link>
        <Link to="/story">📚 Story</Link>
        <Link to="/parent">👨‍👩‍👧 Parent</Link>
      </div>
    </nav>
  );
}