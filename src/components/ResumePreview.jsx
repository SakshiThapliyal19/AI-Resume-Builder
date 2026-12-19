import React, { useState } from "react";
import Template1 from "../templates/Template1";
import Template2 from "../templates/Template2";
import Template3 from "../templates/Template3";
import Template4 from "../templates/Template4";
import Template5 from "../templates/Template5";

const ResumePreview = ({ formData, activeTemplate, showThemePicker = true }) => {
  const [themeColor, setThemeColor] = useState("#000000"); // Default theme color
  const colorOptions = ["#E63946", "#1D3557", "#000000", "#2A9D8F", "#F4A261"];

  // Render selected template with props
  const renderTemplate = () => {
    const templateProps = { formData, themeColor };

    switch (activeTemplate) {
      case "template1":
        return <Template1 {...templateProps} />;
      case "template2":
        return <Template2 {...templateProps} />;
      case "template3":
        return <Template3 {...templateProps} />;
      case "template4":
        return <Template4 {...templateProps} />;
      case "template5":
        return <Template5 {...templateProps} />;
      default:
        return <Template1 {...templateProps} />;
    }
  };

  return (
    <div className="p-6 bg-gray-50">
      {showThemePicker && (
        <div className="print:hidden flex items-center gap-4 mb-4">
          <span className="font-semibold text-gray-700">Select Theme Color:</span>
          {colorOptions.map((color, index) => (
            <button
              key={index}
              onClick={() => setThemeColor(color)}
              style={{ backgroundColor: color }}
              className={`w-6 h-6 rounded-full border-2 ${
                themeColor === color ? "border-black" : "border-transparent"
              }`}
            ></button>
          ))}
        </div>
      )}
      <div id="resume-content">{renderTemplate()}</div>
    </div>
  );
};

export default ResumePreview;