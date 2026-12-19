import { useState } from "react";
import { Loader } from "lucide-react";

function Summary({ formData, setFormData }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { value } = e.target;
    setFormData({ ...formData, summary: value });
  };

  const touchUpWithAI = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/ai/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ summary: formData.summary || "" }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error("Something went wrong. Please try again.");
      }
      setFormData({ ...formData, summary: result.summary });
    } catch (err) {
      console.error("Error refining summary:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-md w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">About Yourself</h2>
      <p className="text-sm text-gray-600 mb-6">
        Provide a brief summary about yourself. You can refine it with AI assistance.
      </p>

      <div className="relative mb-4">
        <textarea
          placeholder={
            loading
              ? "Generating summary, please wait..."
              : "Write about yourself here"
          }
          value={formData.summary || ""}
          onChange={handleChange}
          className={`w-full p-4 border rounded-lg h-32 placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 ${
            loading ? "bg-gray-100 cursor-wait" : "focus:ring-blue-500"
          }`}
          disabled={loading}
        ></textarea>
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader className="animate-spin text-gray-500" size={32} />
          </div>
        )}
      </div>

      <button
        onClick={touchUpWithAI}
        disabled={loading}
        className={`w-full py-3 text-lg font-medium rounded-lg transition ${
          loading
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-gradient-to-r from-indigo-700 to-purple-400 text-white hover:from-purple-400 hover:to-indigo-700"
        }`}
      >
        {loading
          ? "Generating..."
          : formData.summary && formData.summary.trim() !== ""
          ? "Refine with AI"
          : "Generate using AI"}
      </button>

      {error && (
        <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
      )}
    </div>
  );
}

export default Summary;
