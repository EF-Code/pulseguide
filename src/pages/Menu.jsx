import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import tipsData from "../data/healthTips.json";

const topicDetails = {
  hydration: {
    icon: "💧",
    description: "Gentle reminders to drink enough water throughout the day."
  },
  movement: {
    icon: "🏃",
    description: "Simple movement routines to keep energy steady."
  },
  nutrition: {
    icon: "🥦",
    description: "Balanced eating habits that support focus and immunity."
  },
  stress: {
    icon: "🧘",
    description: "Breathing resets and micro-practices for emotional balance."
  },
  sleep: {
    icon: "🌙",
    description: "Wind-down cues and sleep hygiene checklists."
  },
  prevention: {
    icon: "🛡️",
    description: "Preventative care habits to protect you and your loved ones."
  }
};

export default function Menu() {
  const navigate = useNavigate();
  const topics = Object.keys(tipsData);

  return (
    <Layout>
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-green-700 mb-2">📋 PulseGuide Focus Areas</h2>
        <p className="text-gray-600">
          Choose a focus area to see the latest AI-assisted self-care guidance in English.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {topics.map((topic) => {
          const { icon, description } = topicDetails[topic] || {
            icon: "💡",
            description: "General health tips curated by the AI advisor."
          };

          return (
            <button
              key={topic}
              onClick={() => navigate(`/advice?category=${topic}`)}
              className="bg-white border border-green-200 hover:border-green-400 p-6 rounded-xl shadow-md text-left transition hover:shadow-lg"
            >
              <div className="text-3xl mb-2">{icon}</div>
              <h3 className="text-xl font-bold text-green-700 capitalize mb-1">{topic}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
            </button>
          );
        })}
      </div>
    </Layout>
  );
}
