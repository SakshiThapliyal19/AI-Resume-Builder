import React, { useState } from "react";
import NavBar from "./NavBar";
import PersonalDetails from "./forms/PersonalDetails";
import Summary from "./forms/Summary";
import Education from "./forms/Education";
import Projects from "./forms/Projects";
import ProfessionalExperience from "./forms/ProfessionalExperience";
import Skills from "./forms/Skills";
import ResumePreview from "./ResumePreview";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

const ResumeForm = () => {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1); 
  const [activeTemplate, setActiveTemplate] = useState("template1"); 

  // Steps array for the progress bar
  const steps = [
    "Personal Details",
    "Summary",
    "Education",
    "Projects",
    "Experience",
    "Skills",
  ];

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    jobTitle: "",
    address: "",
    phone: "",
    summary: "",
    education: [
      { institution: "", degree: "", major: "", startDate: "", endDate: "" },
    ],
    projects: [
      { title: "", github: "", website: "", description: "" },
    ],
    experience: [
      { position: "", company: "", city: "", state: "", startDate: "", endDate: "", summary: "" },
    ],
    skills: [{ name: "", rating: 0 }],
  });

  const handleDownload = () => {
    const resumeContent = document.getElementById("resume-content");
  
    if (!resumeContent) {
      console.error("Resume content not found.");
      return;
    }
  
    const pdf = new jsPDF("portrait", "mm", "a4");
  
    pdf.html(resumeContent, {
      callback: function (doc) {
        const fileName = formData.fullName
          ? `${formData.fullName}'s Resume.pdf`
          : "Resume.pdf";
        doc.save(fileName);
      },
      x: 0,
      y: 0,
      width: 210,
      windowWidth: resumeContent.scrollWidth,
    });
  };
  
  const handleDone = () => {
    navigate("/result", { state: { formData, activeTemplate } });
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      jobTitle: "",
      address: "",
      phone: "",
      summary: "",
      education: [
        { institution: "", degree: "", major: "", startDate: "", endDate: "" },
      ],
      projects: [
        { title: "", github: "", website: "", description: "" },
      ],
      experience: [
        { position: "", company: "", city: "", state: "", startDate: "", endDate: "", summary: "" },
      ],
      skills: [{ name: "", rating: 0 }],
    });
    setActiveTemplate("template1"); 
    setCurrentStep(1); // Reset progress to the first step
  };

  const nextStep = () => {
    if (currentStep < steps.length) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const goToStep = (index) => {
    setCurrentStep(index + 1); // Navigate to the clicked step
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalDetails formData={formData} setFormData={setFormData} />;
      case 2:
        return <Summary formData={formData} setFormData={setFormData} />;
      case 3:
        return <Education formData={formData} setFormData={setFormData} />;
      case 4:
        return <Projects formData={formData} setFormData={setFormData} />;
      case 5:
        return <ProfessionalExperience formData={formData} setFormData={setFormData} />;
      case 6:
        return <Skills formData={formData} setFormData={setFormData} />;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <NavBar
        onTemplateChange={setActiveTemplate}
        onDownload={handleDownload}
        onReset={handleReset}
      />
      <div className="flex flex-1 overflow-hidden">
        {/* Left Flex Container */}
        <div className="w-1/2 border-r overflow-y-auto bg-white flex flex-col items-center">
          {/* Sticky Progress Bar */}
          <div className="sticky top-0 bg-white z-10 w-full p-4 shadow-md">
            <div className="flex items-center justify-center gap-10">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  {/* Dot */}
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-full cursor-pointer ${
                      currentStep === index + 1
                        ? "bg-indigo-500 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                    onClick={() => goToStep(index)}
                  >
                    {index + 1}
                  </div>
                  {/* Step Name */}
                  <span className="text-sm mt-2 text-gray-600">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <div className="w-full p-6">
            {renderStep()}
            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6 w-full">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className="px-4 py-2 text-indigo-500 rounded border-2 border-indigo-500 disabled:opacity-50"
              >
                Back
              </button>
              {currentStep < steps.length ? (
                <button
                  onClick={nextStep}
                  className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleDone}
                  className="px-4 py-2 text-purple-500 rounded border-2 border-gray-500 hover:text-white hover:bg-purple-500 transition"
                >
                  Done
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Preview Container */}
        <div className="w-1/2 overflow-y-auto bg-gray-50">
          <div id="resume-preview">
            <ResumePreview
              formData={formData}
              activeTemplate={activeTemplate}
              showThemePicker={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeForm;
