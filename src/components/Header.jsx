import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-green-600 to-teal-500 flex items-center justify-center shadow-lg">
            <span className="text-white font-bold tracking-wide">PG</span>
          </div>
          <span className="text-green-700 font-bold text-xl">PulseGuide AI</span>
        </Link>
        <nav className="space-x-4">
            <Link to="/menu" className="text-green-700 hover:underline font-medium">
                Topics
            </Link>
            <Link to="/about" className="text-gray-500 hover:text-green-600 text-sm">
                About
            </Link>
        </nav>
      </div>
    </header>
  );
}
