import React, { useState } from "react";
import { ChevronDown, Download, RefreshCw } from "lucide-react";

const NavBar = ({ onTemplateChange, onDownload, onReset }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("Template 1");

  const templates = [
    { id: "template1", label: "Template 1" },
    { id: "template2", label: "Template 2" },
    { id: "template3", label: "Template 3" },
    { id: "template4", label: "Template 4" },
    { id: "template5", label: "Template 5" },
  ];

  const handleTemplateClick = (id, label) => {
    onTemplateChange(id);
    setSelectedTemplate(label);
    setShowDropdown(false);
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-700 to-purple-400 text-white p-3 flex justify-between items-center shadow-md relative">
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="px-4 py-2 bg-indigo-800 rounded flex items-center gap-2 hover:bg-indigo-900"
        >
          {selectedTemplate}
          <ChevronDown size={18} />
        </button>

        {showDropdown && (
          <div
            className="absolute top-full left-0 mt-2 bg-white text-black rounded shadow-md w-40 z-50"
          >
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => handleTemplateClick(template.id, template.label)}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                {template.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-4">
        <button
          onClick={onReset}
          className="px-4 py-2 bg-purple-700 rounded flex items-center gap-2 hover:bg-purple-800"
        >
          <RefreshCw size={18} />
          Reset
        </button>

        <button
          onClick={onDownload}
          className="px-4 py-2 bg-purple-700 rounded flex items-center gap-2 hover:bg-purple-800"
        >
          <Download size={18} />
          Download as PDF
        </button>
      </div>
    </nav>
  );
};

export default NavBar;