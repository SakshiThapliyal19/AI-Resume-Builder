import React, { useState } from "react";
import OpenAI from "openai";
import { Loader } from "lucide-react";

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

function ProfessionalExperience({ formData, setFormData }) {
  const [loadingIndex, setLoadingIndex] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = async (e, index) => {
    const { name, value } = e.target;
    const updatedExperience = [...formData.experience];

    // Validation for constraints
    if (
      (name === "position" || name === "company") &&
      value.trim().length > 100
    ) {
      setError(`${name} cannot exceed 100 characters.`);
      return;
    }

    if ((name === "city" || name === "state") && /[^a-zA-Z\s]/.test(value)) {
      setError(`${name} should contain only alphabetic characters.`);
      return;
    }

    updatedExperience[index][name] = value;

    if (name === "endDate" && value.trim()) {
      const startDate = updatedExperience[index].startDate;
      if (new Date(value) < new Date(startDate)) {
        setError("End date cannot be earlier than the start date.");
        return;
      }
      await autofillSummary(index, updatedExperience);
    } else {
      setFormData({ ...formData, experience: updatedExperience });
    }
    setError(null);
  };

  const autofillSummary = async (index, updatedExperience) => {
    setLoadingIndex(index);
    setError(null);

    try {
      const experience = updatedExperience[index];
      const prompt = `
        Summarize the following professional experience details into a concise and polished summary of no more than 100 words:
        Position Title: ${experience.position || "N/A"}
        Company Name: ${experience.company || "N/A"}
        City: ${experience.city || "N/A"}
        State: ${experience.state || "N/A"}
        From: ${experience.startDate || "N/A"}
        To: ${experience.endDate || "N/A"}
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content:
              "You are an assistant generating concise professional experience summaries. Respond with a clear and polished summary with no more than 100 words.",
          },
          { role: "user", content: prompt },
        ],
      });

      const aiResponse = completion.choices[0].message.content.trim();
      updatedExperience[index].summary = aiResponse;
      setFormData({ ...formData, experience: updatedExperience });
    } catch (err) {
      console.error("Error fetching AI completion:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoadingIndex(null);
    }
  };

  const addExperience = () => {
    const updatedExperience = [
      ...formData.experience,
      {
        position: "",
        company: "",
        city: "",
        state: "",
        startDate: "",
        endDate: "",
        summary: "",
      },
    ];
    setFormData({ ...formData, experience: updatedExperience });
  };

  const removeExperience = (index) => {
    const updatedExperience = [...formData.experience];
    updatedExperience.splice(index, 1);
    setFormData({ ...formData, experience: updatedExperience });
  };

  const handleSummaryChange = (e, index) => {
    const { value } = e.target;
    const wordCount = value.trim().split(/\s+/).length;

    if (wordCount <= 100) {
      const updatedExperience = [...formData.experience];
      updatedExperience[index].summary = value;
      setFormData({ ...formData, experience: updatedExperience });
    } else {
      setError("Summary cannot exceed 100 words.");
    }
  };

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-md w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Professional Experience</h2>
      <p className="text-sm text-gray-600 mb-6">
        Add details of your previous job experiences.
      </p>

      {formData.experience.map((exp, index) => (
        <div key={index} className="mb-6 border-b pb-4">
          {/* Position and Company */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
            <div>
              <label htmlFor={`position-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                Position Title
              </label>
              <input
                type="text"
                id={`position-${index}`}
                name="position"
                value={exp.position}
                onChange={(e) => handleChange(e, index)}
                placeholder="Enter your position"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                maxLength="100"
                required
              />
            </div>
            <div>
              <label htmlFor={`company-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                Company Name
              </label>
              <input
                type="text"
                id={`company-${index}`}
                name="company"
                value={exp.company}
                onChange={(e) => handleChange(e, index)}
                placeholder="Enter company name"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                maxLength="100"
                required
              />
            </div>
          </div>

          {/* City and State */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
            <div>
              <label htmlFor={`city-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                City
              </label>
              <input
                type="text"
                id={`city-${index}`}
                name="city"
                value={exp.city}
                onChange={(e) => handleChange(e, index)}
                placeholder="Enter city"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                pattern="^[a-zA-Z\s]+$"
                title="City should only contain letters."
              />
            </div>
            <div>
              <label htmlFor={`state-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                State
              </label>
              <input
                type="text"
                id={`state-${index}`}
                name="state"
                value={exp.state}
                onChange={(e) => handleChange(e, index)}
                placeholder="Enter state"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                pattern="^[a-zA-Z\s]+$"
                title="State should only contain letters."
              />
            </div>
          </div>

          {/* Start Date and End Date */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
            <div>
              <label htmlFor={`startDate-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                id={`startDate-${index}`}
                name="startDate"
                value={exp.startDate}
                onChange={(e) => handleChange(e, index)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label htmlFor={`endDate-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                id={`endDate-${index}`}
                name="endDate"
                value={exp.endDate}
                onChange={(e) => handleChange(e, index)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Summary */}
          <div className="relative">
            <label htmlFor={`summary-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
              Summary
            </label>
            <textarea
              id={`summary-${index}`}
              name="summary"
              value={exp.summary}
              onChange={(e) => handleSummaryChange(e, index)}
              placeholder={
                loadingIndex === index
                  ? "Generating summary, please wait..."
                  : "Enter a brief summary or let AI generate it."
              }
              className={`w-full p-3 border rounded-lg h-24 focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                loadingIndex === index ? "bg-gray-100 cursor-wait" : ""
              }`}
              maxLength="500"
              required
            ></textarea>
            {loadingIndex === index && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader className="animate-spin text-gray-500" size={24} />
              </div>
            )}
          </div>

          {/* Remove Button */}
          {formData.experience.length > 1 && (
            <button
              onClick={() => removeExperience(index)}
              className="mt-4 px-4 py-2 bg-white text-red-500 text-sm font-medium rounded-lg border-2 border-red-500"
            >
              Remove Experience
            </button>
          )}
        </div>
      ))}

      {/* Add Experience Button */}
      <div className="flex justify-end">
        <button
          onClick={addExperience}
          className="flex-1 py-3 text-purple-500 bg-white text-lg font-medium rounded-lg border-2 border-purple-400"
        >
          + Add Experience
        </button>
      </div>

      {/* Error Message */}
      {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
    </div>
  );
}

export default ProfessionalExperience;