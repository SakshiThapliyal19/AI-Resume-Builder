import React from "react";

const Template4 = ({ formData, themeColor }) => {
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
      {/* Header Section */}
      {(formData.fullName || formData.jobTitle || formData.phone || formData.email || formData.address) && (
        <div className="text-center mb-3">
          {formData.fullName && (
            <h1 className="text-3xl font-bold" style={{ color: themeColor }}>
              {formData.fullName}
            </h1>
          )}
          {formData.jobTitle && (
            <p className="text-sm text-gray-600 font-semibold italic">{formData.jobTitle}</p>
          )}
          <div className="flex justify-center text-sm text-gray-600 mt-2 gap-4">
            {formData.phone && <span>{formData.phone}</span>}
            {formData.email && <span>{formData.email}</span>}
            {formData.address && <span>{formData.address}</span>}
            {formData.github && <span>{formData.github}</span>}
          </div>
          <hr className="border-t-2 border-gray-300 mt-2" />
        </div>
      )}
      
      {/* Summary Section */}
      {formData.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2" style={{ color: themeColor }}>
            About me
          </h2>
          <p className="text-sm text-gray-700 text-justify">{formData.summary}</p>
          <hr className="border-t-2 border-gray-300 mt-2" />
        </div>
      )}
  
      {/* Skills Section */}
      {formData.skills &&
      formData.skills.length > 0 &&
      formData.skills.some((skill) => skill.name) && (
        <div className="mt-2">
          <h2 className="text-xl font-bold mb-4 text-center" style={{ color: themeColor }}>
            Skills
          </h2>
          <div style={{ backgroundColor: themeColor }} className="h-1 w-full mb-4"></div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-4">
            {formData.skills
              .filter((skill) => skill.name)
              .map((skill, index) => (
                <div key={index} className="flex justify-between items-center">
                  {/* Skill Name */}
                  <p className="text-sm font-semibold">{skill.name}</p>

                  {/* Dots */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-full ${
                          i < skill.rating ? "bg-black" : "bg-gray-300"
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
  
      {/* Experience Section */}
      {formData.experience && formData.experience.some((exp) => exp.position) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2" style={{ color: themeColor }}>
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
          <hr className="border-t-2 border-gray-300 mt-4" />
        </div>
      )}
  
      {/* Education Section */}
      {formData.education && formData.education.some((edu) => edu.institution) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2" style={{ color: themeColor }}>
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
          <hr className="border-t-2 border-gray-300 mt-4" />
        </div>
      )}
  
      {/* Projects Section */}
      {formData.projects && formData.projects.some((project) => project.title) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2" style={{ color: themeColor }}>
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
          <hr className="border-t-2 border-gray-300 mt-4" />
        </div>
      )}
    </div>
  );  
};

export default Template4;