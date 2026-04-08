import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export default function Landing() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <Layout>
      <section className="bg-gradient-to-br from-green-200 via-white to-green-50 text-center py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-green-800 mb-4">
            PulseGuide AI — Your conversational health advisor
          </h1>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            PulseGuide AI delivers evidence-informed, English-first tips, reminders,
            and safety nuggets so you can navigate everyday health with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate("/menu")}
              className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition hover:bg-green-800"
            >
              Ask the AI now
            </button>
            {!user && (
              <button
                onClick={() => navigate("/auth")}
                className="bg-white border border-green-700 text-green-700 px-6 py-3 rounded-lg font-semibold shadow transition hover:bg-green-700 hover:text-white"
              >
                Sign in to personalize
              </button>
            )}
          </div>
          {user && (
            <button
              onClick={logout}
              className="mt-4 text-sm text-gray-500 underline"
            >
              Logout ({user.username})
            </button>
          )}
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-green-50 border border-green-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-green-100 to-white py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-green-800 mb-4">Safety in every suggestion</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            PulseGuide AI synthesizes up-to-date public health guidance but is not
            a replacement for a licensed clinician. Always confirm decisions with
            your doctor, especially for medication, symptoms that persist, or
            anything that feels urgent.
          </p>
          <p className="text-sm text-gray-500">
            The AI is tuned for clarity and empathy in English, and every tip
            includes a note on when to follow up with a professional.
          </p>
        </div>
      </section>
    </Layout>
  );
}

const features = [
  {
    icon: "🤖",
    title: "Conversational insights",
    description: "Ask for quick reminders or dive deep into goal-based scenarios with friendly AI dialogue."
  },
  {
    icon: "🧠",
    title: "Evidence-informed prompts",
    description: "Each response links back to best practices so your self-care follows trusted principles."
  },
  {
    icon: "📊",
    title: "Progress awareness",
    description: "Track habits, log how you feel, and get suggested next steps that respect your schedule."
  },
  {
    icon: "🌿",
    title: "Holistic coverage",
    description: "From hydration and sleep to stress resilience, the advisor stitches together physical and mental health cues."
  },
  {
    icon: "💡",
    title: "Actionable nudges",
    description: "Gentle, timely nudges keep you focused—no jargon, just real guidance you can act on today."
  },
  {
    icon: "🛡️",
    title: "Built-in safety cues",
    description: "Every tip includes when to rest, when to escalate, and how to protect yourself and others."
  }
];
