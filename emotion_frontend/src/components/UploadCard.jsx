import { useState } from "react";

function UploadCard({ onPredict }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handlePredict = async () => {
    if (!file) return;

    setLoading(true);

    try {
      await onPredict(file);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-6 max-w-md w-full min-h-[520px]">
      <h2 className="text-xl font-bold text-white mb-2">Upload Image</h2>

      <p className="text-gray-300 mb-5 text-sm">
        Select a face image and analyze emotion using AI.
      </p>

      <label className="group cursor-pointer block">
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleChange}
        />

        <div className="border-2 border-dashed border-cyan-400/50 rounded-3xl p-7 text-center transition-all duration-300 hover:border-cyan-300 hover:bg-white/5">
          <h3 className="text-white text-lg font-semibold">
            Upload Your Image
          </h3>

          <p className="text-gray-400 mt-2 text-sm">JPG, PNG, WEBP Supported</p>
        </div>
      </label>

      {preview && (
        <div className="mt-5">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <img
              src={preview}
              alt="Preview"
              className="h-56 w-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          <p className="text-center text-gray-300 mt-3 text-sm">{file?.name}</p>
        </div>
      )}

      <button
        onClick={handlePredict}
        disabled={!file || loading}
        className="
          mt-5
          w-full
          py-3
          rounded-2xl
          font-semibold
          text-white
          bg-gradient-to-r
          from-cyan-500
          via-indigo-500
          to-purple-600
          hover:scale-[1.02]
          transition-all
          duration-300
          shadow-lg
          disabled:opacity-50
          disabled:cursor-not-allowed
        "
      >
        {loading ? (
          <span className="flex justify-center items-center gap-3">
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Analyzing...
          </span>
        ) : (
          "Analyze Emotion"
        )}
      </button>
    </div>
  );
}

export default UploadCard;
