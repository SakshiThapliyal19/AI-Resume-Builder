import React from "react";
import { Star } from "lucide-react";

function Skills({ formData, setFormData }) {
  const handleChange = (e, index) => {
    const { name, value } = e.target;
    const updatedSkills = [...formData.skills];
    updatedSkills[index][name] = value;
    setFormData({ ...formData, skills: updatedSkills });
  };

  const addSkill = () => {
    const updatedSkills = [...formData.skills, { name: "", rating: 0 }];
    setFormData({ ...formData, skills: updatedSkills });
  };

  const removeSkill = (index) => {
    const updatedSkills = [...formData.skills];
    if (updatedSkills.length > 1) {
      updatedSkills.splice(index, 1);
      setFormData({ ...formData, skills: updatedSkills });
    }
  };

  const handleRating = (index, rating) => {
    const updatedSkills = [...formData.skills];
    updatedSkills[index].rating = rating;
    setFormData({ ...formData, skills: updatedSkills });
  };

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-md w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Skills</h2>
      <p className="text-sm text-gray-600 mb-6">Add your top professional skills.</p>
      {formData.skills.map((skill, index) => (
        <div
          key={index}
          className="flex items-center justify-between mb-6 border-b pb-4"
        >
          {/* Skill Name Input */}
          <div className="w-3/4">
            <label
              htmlFor={`skill-${index}`}
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Skill Name
            </label>
            <input
              type="text"
              id={`skill-${index}`}
              name="name"
              value={skill.name}
              onChange={(e) => handleChange(e, index)}
              placeholder="Enter skill name"
              className="w-80 p-3 border rounded-lg focus:ring-2 focus:ring-black focus:outline"
            />
          </div>

          {/* Star Rating */}
          <div className="flex items-center gap-2 mt-5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={30}
                className={`cursor-pointer ${
                  skill.rating >= star ? "text-yellow-500" : "text-gray-300"
                }`}
                onClick={() => handleRating(index, star)}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Add and Remove Buttons */}
      <div className="flex gap-4">
        <button
          onClick={addSkill}
          className="flex-1 py-3 text-purple-500 bg-white text-lg font-medium rounded-lg border-2 border-purple-400"
        >
          + Add Skill
        </button>
        {formData.skills.length > 1 && (
          <button
            onClick={() => removeSkill(formData.skills.length - 1)}
            className="flex-1 py-3 bg-white text-red-500 text-lg font-medium rounded-lg border-2 border-red-500"
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

export default Skills;