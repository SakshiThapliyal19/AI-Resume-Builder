import React from "react";

function Projects({ formData, setFormData }) {
  const handleChange = (e, index) => {
    const { name, value } = e.target;
    const updatedProjects = [...formData.projects];
    updatedProjects[index][name] = value;
    setFormData({ ...formData, projects: updatedProjects });
  };

  const addProject = () => {
    if (
      formData.projects.some(
        (project) =>
          project.title.trim() === "" &&
          project.github.trim() === "" &&
          project.website.trim() === "" &&
          project.description.trim() === ""
      )
    ) {
      alert("Please complete the existing project before adding a new one.");
      return;
    }

    const updatedProjects = [
      ...formData.projects,
      { title: "", github: "", website: "", description: "" },
    ];
    setFormData({ ...formData, projects: updatedProjects });
  };

  const removeProject = (index) => {
    const updatedProjects = [...formData.projects];
    updatedProjects.splice(index, 1);
    setFormData({ ...formData, projects: updatedProjects });
  };

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-md w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Projects</h2>
      <p className="text-sm text-gray-600 mb-6">
        Add details about the projects you’ve worked on.
      </p>

      {formData.projects.map((project, index) => (
        <div key={index} className="mb-6 border-b pb-4">
          {/* Project Title */}
          <div className="mb-4">
            <label
              htmlFor={`title-${index}`}
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Project Title
            </label>
            <input
              type="text"
              id={`title-${index}`}
              name="title"
              value={project.title}
              onChange={(e) => handleChange(e, index)}
              placeholder="Enter project title"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          {/* GitHub and Website Links */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
            <div>
              <label
                htmlFor={`github-${index}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                GitHub Link
              </label>
              <input
                type="url"
                id={`github-${index}`}
                name="github"
                value={project.github}
                onChange={(e) => handleChange(e, index)}
                placeholder="Enter GitHub repository link"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                pattern="https?://.+"
                title="Please enter a valid URL (e.g., https://github.com/your-repo)"
              />
            </div>
            <div>
              <label
                htmlFor={`website-${index}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Website Link
              </label>
              <input
                type="url"
                id={`website-${index}`}
                name="website"
                value={project.website}
                onChange={(e) => handleChange(e, index)}
                placeholder="Enter working website link"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                pattern="https?://.+"
                title="Please enter a valid URL (e.g., https://example.com)"
              />
            </div>
          </div>

          {/* Project Description */}
          <div className="mb-4">
            <label
              htmlFor={`description-${index}`}
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Project Description
            </label>
            <textarea
              id={`description-${index}`}
              name="description"
              value={project.description}
              onChange={(e) => handleChange(e, index)}
              placeholder="Describe the project"
              className="w-full p-3 border rounded-lg h-24 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              maxLength="500"
              title="Description must not exceed 500 characters"
            ></textarea>
            <p className="text-sm text-gray-500 mt-1">
              {project.description.length}/500 characters
            </p>
          </div>
        </div>
      ))}

      {/* Add and Remove Buttons */}
      <div className="flex gap-4">
        <button
          onClick={addProject}
          className="flex-1 py-3 text-purple-500 bg-white text-lg font-medium rounded-lg border-2 border-purple-400"
        >
          + Add Project
        </button>
        {formData.projects.length > 0 && (
          <button
            onClick={() => removeProject(formData.projects.length - 1)}
            className="flex-1 py-3 text-red-500 bg-white text-lg font-medium rounded-lg border-2 border-red-400"
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

export default Projects;