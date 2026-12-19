import React from "react";

const Template2 = ({ formData, themeColor }) => {
  const isFormDataEmpty =
    !formData.fullName &&
    !formData.email &&
    !formData.jobTitle &&
    !formData.address &&
    !formData.phone &&
    !formData.summary &&
    (!formData.education || formData.education.length === 0 || !formData.education[0].institution) &&
    (!formData.projects || formData.projects.length === 0 || !formData.projects[0].title) &&
    (!formData.experience || formData.experience.length === 0 || !formData.experience[0].position) &&
    (!formData.skills || formData.skills.length === 0 || !formData.skills.some((skill) => skill.name));

  if (isFormDataEmpty) {
    return (
      <div className="h-full flex p-10 shadow-md items-center justify-center bg-white text-gray-400">
        <p>Your resume preview will appear here as you fill the form.</p>
      </div>
    );
  }

  return (
    <div className="p-8 bg-white rounded shadow-md">
      {/* Personal Details Section */}
      <div className="text-center border-b pb-4 mb-4" style={{ borderColor: themeColor }}>
        <h1 className="text-4xl font-bold uppercase" style={{ color: themeColor }}>
          {formData.fullName || "Your Name"}
        </h1>
        <p className="text-lg font-semibold text-gray-700">{formData.jobTitle || "Your Job Title"}</p>
        <p className="text-sm text-gray-600" style={{ color: themeColor }}>{formData.address || "Your Address"}</p>
        <div className="flex justify-center gap-4 mt-2">
          <p className="text-sm font-medium" style={{ color: themeColor }}>
            {formData.phone || "Your Phone"}
          </p>
          <p className="text-sm font-medium" style={{ color: themeColor }}>
            {formData.email || "Your Email"}
          </p>
        </div>
      </div>

      {/* About Me Section */}
      {formData.summary && (
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2" style={{ color: themeColor }}>
            About Me
          </h2>
          <p className="text-sm text-gray-700 text-justify">{formData.summary}</p>
        </div>
      )}

      {/* Education Section */}
      {formData.education && formData.education.length > 0 && formData.education[0].institution && (
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2" style={{ color: themeColor }}>
            Education
          </h2>
          {formData.education.map((edu, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-lg font-semibold">{edu.institution}</h3>
              <p className="text-sm text-gray-600">
                {edu.degree} | {edu.startDate} - {edu.endDate}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Projects Section */}
      {formData.projects && formData.projects.length > 0 && formData.projects[0].title && (
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2" style={{ color: themeColor }}>
            Projects
          </h2>
          {formData.projects.map((project, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-lg font-semibold">{project.title}</h3>
              {project.description && (
                <p className="text-sm text-gray-700 mt-1 text-justify">{project.description}</p>
              )}
              <div className="flex gap-4 mt-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-500 underline hover:text-blue-700"
                  >
                    GitHub
                  </a>
                )}
                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-500 underline hover:text-blue-700"
                  >
                    Website
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Professional Experience Section */}
      {formData.experience && formData.experience.length > 0 && formData.experience[0].position && (
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2" style={{ color: themeColor }}>
            Professional Experience
          </h2>
          {formData.experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-lg font-semibold">{exp.position}</h3>
              <p className="text-sm text-gray-600">
                {exp.company}, {exp.city}, {exp.state} | {exp.startDate} - {exp.endDate}
              </p>
              <p className="text-sm text-gray-700 mt-1 text-justify">{exp.summary}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills Section */}
      {formData.skills &&
      formData.skills.length > 0 &&
      formData.skills.some((skill) => skill.name) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-4 text-center" style={{ color: themeColor }}>
            Skills
          </h2>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2">
            {formData.skills
              .filter((skill) => skill.name)
              .map((skill, index) => (
                <div
                  key={index}
                  className="flex justify-between text-sm text-gray-700 items-center"
                >
                  <span>{skill.name}</span>
                  <span>({skill.rating}/5)</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Template2;
