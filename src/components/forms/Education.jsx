import React from "react";

function Education({ formData, setFormData }) {
  const handleChange = (e, index) => {
    const { name, value } = e.target;
    const updatedEducation = [...formData.education];

    // Validation for constraints
    if (name === "institution" && value.trim().length > 100) {
      alert("Institution name cannot exceed 100 characters.");
      return;
    }

    if (
      (name === "degree" || name === "major") &&
      (value.trim().length > 50 || /[^a-zA-Z\s]/.test(value))
    ) {
      alert(`${name} should only contain letters and cannot exceed 50 characters.`);
      return;
    }

    updatedEducation[index][name] = value;

    if (name === "endDate" && value.trim()) {
      const startDate = updatedEducation[index].startDate;
      if (new Date(value) < new Date(startDate)) {
        alert("End date cannot be earlier than the start date.");
        return;
      }
    }

    setFormData({ ...formData, education: updatedEducation });
  };

  const addEducation = () => {
    if (
      formData.education.some(
        (edu) =>
          edu.institution.trim() === "" &&
          edu.degree.trim() === "" &&
          edu.major.trim() === "" &&
          edu.startDate.trim() === "" &&
          edu.endDate.trim() === ""
      )
    ) {
      alert("Please complete the existing entry before adding a new one.");
      return;
    }

    const updatedEducation = [
      ...formData.education,
      { institution: "", degree: "", major: "", startDate: "", endDate: "" },
    ];
    setFormData({ ...formData, education: updatedEducation });
  };

  const removeEducation = (index) => {
    const updatedEducation = [...formData.education];
    updatedEducation.splice(index, 1);
    setFormData({ ...formData, education: updatedEducation });
  };

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-md w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Education</h2>
      <p className="text-sm text-gray-600 mb-6">
        Add your educational background below.
      </p>

      {formData.education.map((edu, index) => (
        <div key={index} className="mb-6 border-b pb-4">
          {/* Institution Name */}
          <div className="mb-4">
            <label
              htmlFor={`institution-${index}`}
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              University/Institution
            </label>
            <input
              type="text"
              id={`institution-${index}`}
              name="institution"
              value={edu.institution}
              onChange={(e) => handleChange(e, index)}
              placeholder="Enter institution name"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              maxLength="100"
              required
            />
          </div>

          {/* Degree and Major */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
            <div>
              <label
                htmlFor={`degree-${index}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Degree
              </label>
              <input
                type="text"
                id={`degree-${index}`}
                name="degree"
                value={edu.degree}
                onChange={(e) => handleChange(e, index)}
                placeholder="Enter degree"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                maxLength="50"
                pattern="^[a-zA-Z\s]+$"
                title="Degree should only contain letters and spaces."
                required
              />
            </div>
            <div>
              <label
                htmlFor={`major-${index}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Major
              </label>
              <input
                type="text"
                id={`major-${index}`}
                name="major"
                value={edu.major}
                onChange={(e) => handleChange(e, index)}
                placeholder="Enter major"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                maxLength="50"
                pattern="^[a-zA-Z\s]+$"
                title="Major should only contain letters and spaces."
                required
              />
            </div>
          </div>

          {/* Start Date and End Date */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
            <div>
              <label
                htmlFor={`startDate-${index}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Start Date
              </label>
              <input
                type="date"
                id={`startDate-${index}`}
                name="startDate"
                value={edu.startDate}
                onChange={(e) => handleChange(e, index)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label
                htmlFor={`endDate-${index}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                End Date
              </label>
              <input
                type="date"
                id={`endDate-${index}`}
                name="endDate"
                value={edu.endDate}
                onChange={(e) => handleChange(e, index)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>
          </div>
        </div>
      ))}

      {/* Add and Remove Buttons */}
      <div className="flex gap-4">
        <button
          onClick={addEducation}
          className="flex-1 py-3 text-purple-500 bg-white text-lg font-medium rounded-lg border-2 border-purple-400"
        >
          + Add Education
        </button>
        {formData.education.length > 1 && (
          <button
            onClick={() => removeEducation(formData.education.length - 1)}
            className="flex-1 py-3 text-red-500 bg-white text-lg font-medium rounded-lg border-2 border-red-400"
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

export default Education;
