import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import tipsData from "../data/healthTips.json";

const languageLabels = {
  hausa: "🇳🇬 Hausa",
  yoruba: "🟢 Yoruba",
  igbo: "🟡 Igbo"
};

export default function Advice() {
  const query = new URLSearchParams(useLocation().search);
  const category = query.get("category") || "malaria";

  const [lang, setLang] = useState("hausa");
  const [tips, setTips] = useState([]);
  const [viewMode, setViewMode] = useState("read"); // read or listen

  useEffect(() => {
    setTips(tipsData[category]?.[lang] || []);
  }, [category, lang]);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-6">
          <a href="/" className="hover:underline">🏠 Home</a> &nbsp;/&nbsp;
          <a href="/menu" className="hover:underline">Topics</a> &nbsp;/&nbsp;
          <span className="capitalize text-green-700">{category}</span>
        </div>

        {/* Header */}
        <h2 className="text-3xl font-bold text-green-700 mb-4 capitalize">
          {category} Tips
        </h2>
        <p className="text-gray-600 mb-6">
          View or listen to these health tips in your preferred language.
        </p>

        {/* Language Switcher */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {Object.keys(tipsData[category] || {}).map((key) => (
            <button
              key={key}
              onClick={() => setLang(key)}
              className={`px-4 py-2 rounded-md font-medium transition ${
                key === lang
                  ? "bg-green-600 text-white"
                  : "bg-white text-green-700 border border-green-400"
              }`}
            >
              {languageLabels[key] || key.toUpperCase()}
            </button>
          ))}
        </div>

        {/* View Mode Toggle */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setViewMode("read")}
            className={`px-4 py-2 rounded-md font-medium transition ${
              viewMode === "read"
                ? "bg-green-600 text-white"
                : "bg-white text-green-700 border border-green-400"
            }`}
          >
            📖 Read
          </button>
          <button
            onClick={() => setViewMode("listen")}
            className={`px-4 py-2 rounded-md font-medium transition ${
              viewMode === "listen"
                ? "bg-green-600 text-white"
                : "bg-white text-green-700 border border-green-400"
            }`}
          >
            🔊 Listen
          </button>
        </div>

        {/* Health Tips */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          {tips.length === 0 ? (
            <p className="text-gray-500">No tips available in this language.</p>
          ) : (
            tips.map((tip, idx) => (
              <div key={idx} className="mb-6 border-b pb-4">
                <p className="text-green-800 mb-2 font-medium">
                  Tip #{idx + 1}
                </p>
                {viewMode === "read" ? (
                  <p className="text-gray-700 text-lg">{tip}</p>
                ) : (
                  <audio controls className="w-full">
                    <source
                      src={`/audio/${category}_${lang}_${idx + 1}.mp3`}
                      type="audio/mp3"
                    />
                    Your browser does not support the audio element.
                  </audio>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
