import React from "react";
import { FileText } from "lucide-react"; // Lucide icon for the button
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const handleCreateCV = () => {
    navigate("/forms");
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-600 text-white overflow-hidden">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row h-full w-full">
        {/* Left Section */}
        <div className="flex flex-col justify-center items-start p-10 md:w-1/2 space-y-6">
          <h1 className="text-5xl font-bold leading-tight">
            Build Your Professional <br />
            <span className="text-yellow-300">Resume</span> in Minutes
          </h1>
          <p className="text-lg text-gray-200">
            Stand out from the crowd with a beautifully designed resume. Our
            easy-to-use builder lets you create a CV tailored to your needs.
          </p>
          <button
            onClick={handleCreateCV}
            className="flex items-center px-6 py-3 bg-yellow-300 text-indigo-600 font-semibold text-lg rounded-lg shadow-lg hover:bg-yellow-400 transition"
          >
            <FileText className="w-5 h-5 mr-2" />
            Create CV
          </button>
        </div>

        {/* Right Section */}
        <div className="hidden md:flex items-center justify-center md:w-1/2 relative">
          <img
            src="https://images.pexels.com/photos/3183186/pexels-photo-3183186.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Resume Illustration"
            className="w-full h-full object-cover rounded-lg shadow-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
