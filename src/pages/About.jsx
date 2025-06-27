import Layout from "../components/Layout";

export default function About() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-green-700 mb-4">About MyHealth Naija</h2>
        <p className="text-gray-700 mb-4 text-lg">
          MyHealth Naija is a health platform built to make health advice
          accessible to Nigerians in their local languages. It’s made for areas with low internet, low literacy,
          and limited access to professional healthcare.
        </p>

        <div className="bg-green-50 p-6 rounded-xl text-left shadow-md mt-8">
          <h3 className="text-green-700 font-semibold mb-2 text-xl">🎯 Our Mission</h3>
          <p className="text-gray-600 mb-4">
            To bridge the health information gap for rural and underserved communities using mobile-friendly,
            multilingual content in audio and text formats and supply digital health tools with remote patient monitoring systems for the wellbeing of our beloved Nigerians.
          </p>

          <h3 className="text-green-700 font-semibold mb-2 text-xl">🤝 Partners & Contributors</h3>
          <p className="text-gray-600 mb-4">Developed by TechMob.</p>

        </div>
      </div>
    </Layout>
  );
}
