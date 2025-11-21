import React, { useState } from "react";
import { Link } from "react-router-dom";
import { addprojectApi } from "../services/AllApi";

const AddProject = () => {
  const [project, setProject] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
  });

  const handleAddProject = async () => {
    if (!project.title || !project.description || !project.image || !project.category) {
      alert("Please fill all fields before submitting.");
      return;
    }

    try {
      const response = await addprojectApi(project);

      if (response.status === 200) {
        alert("Project added successfully!");
        setProject({ title: "", description: "", image: "", category: "" });
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      console.error(error);
      alert("Server error! Check your backend.");
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 text-black flex justify-center items-start py-16 px-4">

      {/* MAIN WRAPPER */}
      <div className="w-full max-w-xl bg-white border border-gray-300 shadow-lg rounded-xl p-6 md:p-8
                      hover:shadow-2xl transition duration-300">

        {/* TOP BUTTONS */}
        <div className="flex justify-between items-center mb-4">
          {/* BACK */}
          <Link
            to="/admin"
            className="inline-flex items-center text-sm font-medium text-black hover:opacity-70 transition"
          >
            <span className="text-lg mr-2">←</span> Back
          </Link>

          {/* ALL PROJECTS */}
          <Link
            to="/adminAllprojects"
            className="text-sm font-semibold bg-black text-white px-4 py-2 rounded-full 
            hover:bg-gray-800 transition active:scale-95"
          >
            View All Projects
          </Link>
        </div>

        {/* HEADING */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">
          Add Project
        </h1>

        <p className="text-center text-gray-600 mb-6 text-sm">
          Add project details to display on Raynott E-Tech.
        </p>

        {/* FORM */}
        <form className="space-y-4">

          {/* TITLE */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Project Title</label>
            <input
              type="text"
              value={project.title}
              placeholder="add project title here.."
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100 
              focus:bg-white focus:outline-none text-sm"
              onChange={(e) => setProject({ ...project, title: e.target.value })}
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Detailed Description</label>
            <textarea
              rows="4"
              value={project.description}
              placeholder="Full description of the project..."
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100
              focus:bg-white focus:outline-none resize-none text-sm"
              onChange={(e) => setProject({ ...project, description: e.target.value })}
            ></textarea>
          </div>

          {/* IMAGE URL */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Project Image (URL)</label>
            <input
              type="text"
              value={project.image}
              placeholder="https://example.com/image.jpg"
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100
              focus:bg-white focus:outline-none text-sm"
              onChange={(e) => setProject({ ...project, image: e.target.value })}
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Category</label>
            <input
              type="text"
              value={project.category}
              placeholder="give category here.."
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100
              focus:bg-white focus:outline-none text-sm"
              onChange={(e) => setProject({ ...project, category: e.target.value })}
            />
          </div>

          {/* SUBMIT BUTTON */}
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={handleAddProject}
              className="bg-black text-white px-10 py-2 rounded-full text-sm 
              hover:bg-gray-800 active:scale-95 transition shadow"
            >
              Add Project
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddProject;
