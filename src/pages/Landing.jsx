import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export default function Landing() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <Layout>
      <section className="bg-green-50 text-center py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-green-700 mb-4">
            Empowering Nigeria Through Health Literacy
          </h1>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Access reliable health advice in Hausa, Yoruba, and Igbo — designed for every Nigerian, everywhere. 
            From malaria prevention to maternal care, knowledge saves lives.
          </p>
          <button
            onClick={() => navigate("/menu")}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            🌿 Explore Health Topics
          </button>

          {/* Auth Buttons */}
          <div className="mt-6 space-y-3">
  {!user ? (
    <>
      <button
        onClick={() => navigate("/auth")}
        className="block w-full bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-green-700 transition"
      >
        📝 Create a New Account
      </button>
      <button
        onClick={() => navigate("/auth")}
        className="block w-full bg-white border border-green-600 text-green-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-green-600 hover:text-white transition"
      >
        🔐 Login with Existing Account
      </button>
    </>
  ) : (
    <button
      onClick={logout}
      className="mt-4 bg-red-100 border border-red-500 text-red-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-red-600 hover:text-white transition"
    >
      🚪 Logout ({user.username})
    </button>
  )}
</div>

        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-green-50 border border-green-200 p-6 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-bold text-green-700 mb-1">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-green-100 py-10">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-green-700 mb-4">Why MyHealth Naija?</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Over 100 million Nigerians face health literacy barriers due to language and digital access. 
            Our platform helps bridge that gap with culturally relevant, offline-friendly health content.
          </p>
          <button
            onClick={() => user ? navigate("/menu") : navigate("/auth")}
            className="bg-white border border-green-500 text-green-700 font-semibold px-6 py-2 rounded hover:bg-green-600 hover:text-white transition"
          >
            🚀 Get Started
          </button>
        </div>
      </section>
    </Layout>
  );
}

const features = [
  {
    icon: "🔊",
    title: "Audio Guidance",
    description: "Listen to health tips in Hausa, Yoruba, and Igbo."
  },
  {
    icon: "🌍",
    title: "Multilingual Support",
    description: "Designed for rural communities using native Nigerian languages."
  },
  {
    icon: "📱",
    title: "Mobile-Friendly",
    description: "Works on all devices, even on low-end phones and on poor networks."
  },
  {
    icon: "📖",
    title: "Trusted Information",
    description: "Tips drawn from verified healthcare institutions and practitioners."
  },
  {
    icon: "🤝",
    title: "Community First",
    description: "Built to empower rural neighborhoods through simple, accessible design."
  },
  {
    icon: "🚰",
    title: "Focus on Common Issues",
    description: "Topics include malaria, hygiene, maternal care, mental health, and more."
  }
];
