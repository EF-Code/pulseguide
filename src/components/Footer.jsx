export default function Footer() {
    return (
      <footer className="bg-green-100 mt-10 py-6">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
          <p>PulseGuide AI © {new Date().getFullYear()} — Trusted health guidance powered by artificial intelligence.</p>
          <p className="mt-2 text-xs text-gray-400">This platform is for informational purposes only and is not a substitute for professional medical care.</p>
        </div>
      </footer>
    );
  }
  
