export default function Footer() {
    return (
      <footer className="bg-green-100 mt-10 py-6">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
          <p>📢 MyHealth Naija © {new Date().getFullYear()} — Empowering communities with knowledge.</p>
          <p className="mt-2">Built with ❤️ in Nigeria</p>
        </div>
      </footer>
    );
  }
  