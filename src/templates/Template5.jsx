import React from "react";

const Template5 = ({ formData, themeColor = "#003366" }) => {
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
    (!formData.skills || formData.skills.length === 0 || !formData.skills.some((skill) => skill.name)) &&
    !formData.github;

  if (isFormDataEmpty) {
    return (
      <div className="h-full flex p-10 shadow-md items-center justify-center bg-white text-gray-400">
        <p>Your resume preview will appear here as you fill the form.</p>
      </div>
    );
  }

  return (
    <div className="p-8 bg-white rounded shadow-md max-w-4xl mx-auto">
      {/* Header Section */}
      <div className="mb-8">
        {formData.fullName && (
          <h1 className="text-3xl font-bold text-center mb-4" style={{ color: themeColor }}>
            {formData.fullName}
          </h1>
        )}

        <div className="flex justify-center gap-4 text-sm">
          {formData.address && (
            <div className="flex items-center gap-1">
              <span>🏠</span>
              <span>{formData.address}</span>
            </div>
          )}
          {formData.email && (
            <div className="flex items-center gap-1">
              <span>✉️</span>
              <span>{formData.email}</span>
            </div>
          )}
          {formData.phone && (
            <div className="flex items-center gap-1">
              <span>📞</span>
              <span>{formData.phone}</span>
            </div>
          )}
          {formData.website && (
            <div className="flex items-center gap-1">
              <span>🌐</span>
              <a
                href={formData.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                {formData.website}
              </a>
            </div>
          )}
          {formData.github && (
            <div className="flex items-center gap-1">
              <span>👤</span>
              <a
                href={formData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                {formData.github}
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Summary Section */}
      {formData.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2" style={{ color: themeColor }}>
            About Me
          </h2>
          <p className="text-sm text-gray-700 text-justify">{formData.summary}</p>
        </div>
      )}

      {/* Skills Section */}
      {formData.skills && formData.skills.some((skill) => skill.name) && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2" style={{ color: themeColor }}>
            Skills
          </h2>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
            {formData.skills
              .filter((skill) => skill.name)
              .map((skill, index) => (
                <p key={index}>
                  <span className="font-medium">{skill.name}</span>
                  {skill.rating && <span>: {skill.rating}/5</span>}
                </p>
              ))}
          </div>
        </div>
      )}

      {/* Experience Section */}
      {formData.experience && formData.experience.some((exp) => exp.position) && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2" style={{ color: themeColor }}>
            Experience
          </h2>
          {formData.experience.map((exp, index) => (
            <div key={index} className="mb-4">
              {exp.position && (
                <h3 className="text-md font-medium">
                  {exp.position}
                  {exp.company && <span className="text-gray-600"> | {exp.company}</span>}
                </h3>
              )}
              <p className="text-sm text-gray-600">
                {exp.startDate && `${exp.startDate}`} {exp.endDate && ` - ${exp.endDate}`}
              </p>
              {exp.summary && <p className="text-sm text-gray-700 mt-1 text-justify">{exp.summary}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Education Section */}
      {formData.education && formData.education.some((edu) => edu.institution) && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2" style={{ color: themeColor }}>
            Education
          </h2>
          {formData.education.map((edu, index) => (
            <div key={index} className="mb-4">
              {edu.institution && (
                <h3 className="text-md font-medium">{edu.institution}</h3>
              )}
              <p className="text-sm text-gray-600">
                {edu.degree}
                {edu.startDate && ` | ${edu.startDate}`}
                {edu.endDate && ` - ${edu.endDate}`}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Projects Section */}
      {formData.projects && formData.projects.some((project) => project.title) && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2" style={{ color: themeColor }}>
            Projects
          </h2>
          {formData.projects.map((project, index) => (
            <div key={index} className="mb-4">
              {project.title && (
                <h3 className="text-md font-medium">{project.title}</h3>
              )}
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
    </div>
  );
};

export default Template5;
