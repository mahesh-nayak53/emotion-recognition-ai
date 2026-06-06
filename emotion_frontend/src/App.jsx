import { useState } from "react";

import Navbar from "./components/Navbar";
import UploadCard from "./components/UploadCard";
import ResultCard from "./components/ResultCard";
import HistoryTable from "./components/HistoryTable";

import { predictEmotion } from "./services/emotionService";
import StatsCards from "./components/StatsCards";

function App() {
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const handlePredict = async (file) => {
    try {
      const response = await predictEmotion(file);
      setResult(response);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
      <Navbar />

      {/* Background Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
            <span className="text-cyan-300 font-medium">
              Deep Learning • TensorFlow • Spring Boot
            </span>
          </div>

          <h1 className="text-6xl font-extrabold text-white mb-4">
            AI Facial Emotion Recognition
          </h1>

          <StatsCards />

          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Upload an image and detect emotions using a deep learning model
            powered by TensorFlow, FastAPI, Spring Boot, and React.
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-8">
          <UploadCard onPredict={handlePredict} />
          <ResultCard result={result} />
        </div>

        {/* History */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-8 mt-12">
          <HistoryTable />
        </div>
      </div>
    </div>
  );
}

export default App;
