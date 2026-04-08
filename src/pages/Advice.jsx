import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import tipsData from "../data/healthTips.json";

export default function Advice() {
  const navigate = useNavigate();
  const query = new URLSearchParams(useLocation().search);
  const category = query.get("category") || "hydration";
  const categoryData = tipsData[category] || tipsData.hydration;
  const availableCategories = Object.keys(tipsData);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-sm text-gray-500">
          <a href="/" className="hover:underline">🏠 Home</a> &nbsp;/&nbsp;
          <a href="/menu" className="hover:underline">Topics</a> &nbsp;/&nbsp;
          <span className="capitalize text-green-700">{category}</span>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-3xl font-bold text-green-800 capitalize mb-2">
            {category} focus
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            {categoryData.summary}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {availableCategories.map((topic) => (
              <button
                key={topic}
                onClick={() => navigate(`/advice?category=${topic}`)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                  topic === category
                    ? "bg-green-700 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-green-100"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          <div className="divide-y divide-gray-200">
            {categoryData.tips.map((tip, index) => (
              <div key={tip} className="py-4">
                <p className="text-green-800 font-semibold text-sm mb-1">
                  Tip #{index + 1}
                </p>
                <p className="text-gray-700 leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-4">
            <h3 className="text-lg font-semibold text-green-800 mb-1">
              When to talk to a professional
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {categoryData.whenToSeeDoctor}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-green-700 to-teal-600 text-white p-6 shadow-lg">
          <h3 className="text-xl font-semibold mb-2">AI notes</h3>
          <p className="text-sm leading-relaxed">
            PulseGuide AI synthesizes publicly available guidance to highlight common-sense actions.
            It is not a diagnostic tool, so always prioritize an in-person evaluation if anything worsens.
          </p>
        </div>
      </div>
    </Layout>
  );
}
