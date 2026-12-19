import React from "react";

const Template1 = ({ formData, themeColor }) => {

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
      <div className="h-full flex items-center justify-center p-10 text-gray-400">
        <p>Your resume preview will appear here as you fill the form.</p>
      </div>
    );
  }

  return (
    <div className="p-8 bg-white rounded shadow-md">
      {/* Personal Details Section */}
      <div className="text-center">
        <h1 className="text-3xl font-bold" style={{ color: themeColor }}>
          {formData.fullName || "Your Name"}
        </h1>
        <p className="text-lg text-black font-semibold">{formData.jobTitle || "Your Job Title"}</p>
        <p className="text-sm text-gray-600" style={{ color: themeColor }}>{formData.address || "Your Address"}</p>

        <div className="flex justify-between mt-4">
          <p className="text-sm font-semibold" style={{ color: themeColor }}>
            {formData.phone || "Your Phone"}
          </p>
          <p className="text-sm font-semibold" style={{ color: themeColor }}>
            {formData.email || "Your Email"}
          </p>
        </div>
        <div style={{ backgroundColor: themeColor }} className="mt-2 h-1 w-full"></div>
      </div>

      {/* About Me Section */}
      {formData.summary && (
        <div className="mt-2">
          <p className="text-sm text-gray-700 text-justify">{formData.summary}</p>
        </div>
      )}

      {/* Education Section */}
      {formData.education && formData.education.length > 0 && formData.education[0].institution && (
        <div className="mt-2">
          <h2 className="text-xl font-bold mb-2 text-center" style={{ color: themeColor }}>
            Education
          </h2>
          <div style={{ backgroundColor: themeColor }} className="h-1 w-full"></div>
          {formData.education.map((edu, index) => (
            <div key={index} className="mt-4">
              <h3 className="text-lg font-semibold" style={{ color: themeColor }}>
                {edu.institution}
              </h3>
              <p className="text-sm text-gray-600">
                {edu.degree} | {edu.startDate} - {edu.endDate}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Projects Section */}
      {formData.projects && formData.projects.length > 0 && formData.projects[0].title && (
        <div className="mt-2">
          <h2
            className="text-xl font-bold mb-2 text-center"
            style={{ color: themeColor }}
          >
            Projects
          </h2>
          <div
            style={{ backgroundColor: themeColor }}
            className="h-1 w-full"
          ></div>
          {formData.projects.map((project, index) => (
            <div key={index} className="mt-4">
              {/* Project Title */}
              <h3
                className="text-lg font-semibold mb-1"
                style={{ color: themeColor }}
              >
                {project.title}
              </h3>
              
              {/* Project Description */}
              {project.description && (
                <p className="text-sm text-gray-700 mb-2 text-justify">{project.description}</p>
              )}

              {/* GitHub and Website Links */}
              <div className="flex gap-4">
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
        <div className="mt-2">
          <h2 className="text-xl font-bold mb-2 text-center" style={{ color: themeColor }}>
            Professional Experience
          </h2>
          <div style={{ backgroundColor: themeColor }} className="h-1 w-full"></div>
          {formData.experience.map((exp, index) => (
            <div key={index} className="mt-4">
              <h3 className="text-lg font-semibold" style={{ color: themeColor }}>
                {exp.position}
              </h3>
              <p className="text-sm text-gray-600">
                {exp.company}, {exp.city}, {exp.state} | {exp.startDate} - {exp.endDate}
              </p>
              <p className="text-sm text-gray-700 mt-2 text-justify">{exp.summary}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills Section */}
      {formData.skills &&
      formData.skills.length > 0 &&
      formData.skills.some((skill) => skill.name) && (
        <div className="mt-2">
          <h2 className="text-xl font-bold mb-2 text-center" style={{ color: themeColor }}>
            Skills
          </h2>
          <div style={{ backgroundColor: themeColor }} className="h-1 w-full"></div>
          {formData.skills
            .filter((skill) => skill.name)
            .map((skill, index) => (
              <div key={index} className="flex justify-between items-center mt-2">
                {/* Skill Name */}
                <p className="text-sm font-semibold">{skill.name}</p>

                {/* Dots */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-full ${
                        i < skill.rating ? "bg-yellow-500" : "bg-gray-300"
                      }`}
                    ></div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default Template1;