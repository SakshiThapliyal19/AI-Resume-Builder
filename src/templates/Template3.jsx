import React from "react";

const Template3 = ({ formData, themeColor }) => {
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
      {(formData.fullName || formData.email || formData.phone || formData.jobTitle || formData.address) && (
        <div className="text-left mb-6">
          {formData.fullName && (
            <h1 className="text-4xl font-bold" style={{ color: themeColor }}>
              {formData.fullName}
            </h1>
          )}
          {formData.jobTitle && (
            <p className="text-sm text-gray-600 italic">{formData.jobTitle}</p>
          )}
          <div className="flex gap-4 text-sm mt-2">
            {formData.phone && <span className="font-medium">{formData.phone}</span>}
            {formData.email && <span className="font-medium">{formData.email}</span>}
          </div>
          <div className="flex gap-4 text-sm mt-2">
            {formData.address && <span>{formData.address}</span>}
            {formData.github && <span>{formData.github}</span>}
          </div>
          <hr className="border-t-2 border-gray-300 mt-4" />
        </div>
      )}

      {/* About Me Section */}
      {formData.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold" style={{ color: themeColor }}>
            About me
          </h2>
          <p className="text-sm text-gray-700 text-justify">{formData.summary}</p>
          <hr className="border-t-2 border-gray-300 mt-4" />
        </div>
      )}

      {/* Education Section */}
      {formData.education && formData.education.some((edu) => edu.institution) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2" style={{ color: themeColor }}>
            Education
          </h2>
          {formData.education
            .filter((edu) => edu.institution)
            .map((edu, index) => (
              <div key={index} className="mb-2">
                <h3 className="text-md font-medium">{edu.institution}</h3>
                <p className="text-sm text-gray-600">
                  {edu.degree} {edu.startDate && `| ${edu.startDate}`}{" "}
                  {edu.endDate && `- ${edu.endDate}`}
                </p>
              </div>
            ))}
          <hr className="border-t-2 border-gray-300 mt-4" />
        </div>
      )}

      {/* Professional Experience Section */}
      {formData.experience && formData.experience.some((exp) => exp.position) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2" style={{ color: themeColor }}>
            Work Experience
          </h2>
          {formData.experience
            .filter((exp) => exp.position)
            .map((exp, index) => (
              <div key={index} className="mb-2">
                <h3 className="text-md font-medium">{exp.position}</h3>
                <p className="text-sm text-gray-600">
                  {exp.company}, {exp.city}, {exp.state}{" "}
                  {exp.startDate && `| ${exp.startDate}`}{" "}
                  {exp.endDate && `- ${exp.endDate}`}
                </p>
                {exp.summary && (
                  <p className="text-sm text-gray-700 mt-1 text-justify">{exp.summary}</p>
                )}
              </div>
            ))}
          <hr className="border-t-2 border-gray-300 mt-4" />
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
          <div className="flex justify-between gap-x-10">
            {/* Left Column */}
            <ul className="w-1/2">
              {formData.skills
                .filter((skill) => skill.name)
                .slice(0, 5) // First 5 skills
                .map((skill, index) => (
                  <li key={index} className="flex justify-between text-sm text-gray-700 mb-1">
                    <span>{skill.name}</span>
                    <span>{skill.rating}/5</span>
                  </li>
                ))}
            </ul>
            {/* Right Column */}
            <ul className="w-1/2">
              {formData.skills
                .filter((skill) => skill.name)
                .slice(5) // Remaining skills
                .map((skill, index) => (
                  <li key={index} className="flex justify-between text-sm text-gray-700 mb-1">
                    <span>{skill.name}</span>
                    <span>{skill.rating}/5</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}

      {/* Projects Section */}
      {formData.projects && formData.projects.some((project) => project.title) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2" style={{ color: themeColor }}>
            Achievements and Interests
          </h2>
          {formData.projects
            .filter((project) => project.title)
            .map((project, index) => (
              <div key={index} className="mb-2">
                <h3 className="text-md font-medium">{project.title}</h3>
                {project.description && (
                  <p className="text-sm text-gray-700 text-justify">{project.description}</p>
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
          <hr className="border-t-2 border-gray-300 mt-4" />
        </div>
      )}
    </div>
  );
};

export default Template3;