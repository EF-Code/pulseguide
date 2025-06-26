import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <img src="/logo.png" alt="MyHealth Naija Logo" className="h-8 w-8" />
          <span className="text-green-700 font-bold text-xl">MyHealth Naija</span>
        </Link>
        <nav className="space-x-4">
          <Link to="/menu" className="text-green-700 hover:underline font-medium">
            Topics
          </Link>
          <a href="https://vercel.com" className="text-gray-500 hover:text-green-600 text-sm" target="_blank">
            About
          </a>
        </nav>
      </div>
    </header>
  );
}
