import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import Confetti from "react-confetti";
import ResumePreview from "../components/ResumePreview";

const Result = () => {
  const { state } = useLocation();
  const { formData, activeTemplate } = state;
  const navigate = useNavigate();

  const [showConfetti, setShowConfetti] = useState(true);

  // Stop confetti after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000); // 5 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleDownload = () => {
    const resumeContent = document.getElementById("resume-content");

    if (!resumeContent) {
      console.error("Resume content not found.");
      return;
    }

    const pdf = new jsPDF("portrait", "mm", "a4");

    pdf.html(resumeContent, {
      callback: (doc) => {
        const fileName = formData.fullName
          ? `${formData.fullName}'s Resume.pdf`
          : "Resume.pdf";
        doc.save(fileName);
      },
      x: 10,
      y: 10,
      width: 190,
      windowWidth: resumeContent.scrollWidth,
    });
  };

  return (
    <div className="-bottom-5 h-screen flex flex-col items-center bg-gray-100 relative">
      {/* Confetti Effect */}
      {showConfetti && (
        <Confetti width={window.innerWidth} height={window.innerHeight} />
      )}

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-4 left-4 px-4 py-2 text-indigo-500 rounded border-2 border-indigo-500 z-50"
      >
        ← Back
      </button>

      {/* Resume Content with Scroll */}
      <div
        id="resume-preview"
        className="bg-white shadow-lg p-6 w-3/4 h-[80%] overflow-y-auto"
      >
        <ResumePreview
          formData={formData}
          activeTemplate={activeTemplate}
          showThemePicker={false}
        />
      </div>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        className="fixed bottom-10 text-purple-500 bg-white text-lg font-medium rounded-lg border-2 border-purple-400 px-12 p-4"
      >
        Download & Apply
      </button>
    </div>
  );
};

export default Result;
