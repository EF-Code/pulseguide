import Layout from "../components/Layout";

export default function About() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <h2 className="text-3xl font-bold text-green-800 mt-4">About PulseGuide AI</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          PulseGuide AI is a conversational health advisor that stays focused on clarity,
          empathy, and English-first communication. It weaves scientific public health guidance
          with personal wellness nudges so people can feel confident navigating daily decisions.
        </p>
        <div className="bg-white shadow-lg rounded-2xl p-6 text-left border border-green-100">
          <h3 className="text-xl font-semibold text-green-800 mb-2">Our mission</h3>
          <p className="text-gray-600 mb-4">
            To make reliable, science-backed health guidance understandable and accessible from anywhere,
            with a human-friendly voice that reminds you of what matters most.
          </p>
          <h3 className="text-xl font-semibold text-green-800 mb-2">How it works</h3>
          <p className="text-gray-600">
            An AI assistant organizes curated tips across routine care, mental wellness, and preventative habits.
            Every suggestion is paired with context so you know when to seek medical help, which is why
            the product always nudges you back to qualified providers for anything complex.
          </p>
        </div>
        <div className="text-sm text-gray-500 px-4">
          ⓘ PulseGuide AI does not diagnose conditions or prescribe treatments. Always consult a licensed
          practitioner for medical emergencies, prescription medications, or persistent symptoms.
        </div>
      </div>
    </Layout>
  );
}
