import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import tipsData from "../data/healthTips.json";

const topicDetails = {
  malaria: {
    icon: "🦟",
    description: "Prevent, treat, and protect against malaria infections.",
  },
  hygiene: {
    icon: "🧼",
    description: "Personal and household hygiene best practices.",
  },
  nutrition: {
    icon: "🍎",
    description: "Healthy eating habits to stay nourished and strong.",
  },
  "maternal health": {
    icon: "🤰",
    description: "Support and care for pregnant and nursing mothers.",
  },
  "child care": {
    icon: "🧒",
    description: "How to keep children healthy, safe, and growing well.",
  },
  "water safety": {
    icon: "🚰",
    description: "Safe water handling to avoid disease.",
  },
  "first aid": {
    icon: "⛑️",
    description: "Basic first aid steps everyone should know.",
  },
  "mental health": {
    icon: "🧠",
    description: "Tips to maintain emotional and mental wellbeing.",
  },
  "disease prevention": {
    icon: "🛡️",
    description: "Prevent common diseases through simple actions.",
  },
  "common illnesses": {
    icon: "🤒",
    description: "Identify and handle everyday health conditions.",
  }
};

export default function Menu() {
  const navigate = useNavigate();
  const topics = Object.keys(tipsData);

  return (
    <Layout>
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-green-700 mb-2">📋 Health Topics</h2>
        <p className="text-gray-600">
          Choose a topic to view or listen to health tips in your local language.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {topics.map((topic) => {
          const { icon, description } = topicDetails[topic] || {
            icon: "💡",
            description: "Health advice for your community."
          };

          return (
            <button
              key={topic}
              onClick={() => navigate(`/advice?category=${topic}`)}
              className="bg-white border border-green-200 hover:border-green-400 p-6 rounded-xl shadow-md text-left transition hover:shadow-lg"
            >
              <div className="text-3xl mb-2">{icon}</div>
              <h3 className="text-xl font-bold text-green-700 capitalize mb-1">{topic}</h3>
              <p className="text-gray-600 text-sm">{description}</p>
            </button>
          );
        })}
      </div>
    </Layout>
  );
}
