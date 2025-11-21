import React, { useState } from "react";
import { Link } from "react-router-dom";
import { addCareerApi } from "../services/AllApi";

const AddJob = () => {
  const [add, setAdd] = useState({
    title: "",
    jobtype: "",
    experience: "",
    skills: "",
    location: "",
    salary: "",
  });

  const handleAddCareer = async () => {
    if (!add.title || !add.jobtype || !add.experience || !add.skills || !add.location || !add.salary) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await addCareerApi(add);

      if (response.status === 200) {
        alert("Job Added Successfully");

        setAdd({
          title: "",
          jobtype: "",
          experience: "",
          skills: "",
          location: "",
          salary: "",
        });
      } else {
        alert("Something went wrong");
      }
    } catch (error) {
      alert("Server error — check your backend");
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 text-black flex justify-center items-start py-16 px-4">

      {/* WRAPPER CARD */}
      <div className="w-full max-w-xl bg-white border border-gray-300 shadow-lg rounded-xl p-6 md:p-8 hover:shadow-2xl transition-all duration-300">

        {/* TOP BUTTONS */}
        <div className="flex justify-between items-center mb-4">
          {/* BACK BUTTON */}
          <Link
            to="/admin"
            className="inline-flex items-center text-sm font-medium text-black hover:opacity-70 transition"
          >
            <span className="text-lg mr-2">←</span> Back
          </Link>

          {/* ALL JOBS BUTTON */}
          <Link
            to="/adminAlljobs"
            className="text-sm font-semibold bg-black text-white px-4 py-2 rounded-full 
              hover:bg-gray-800 transition active:scale-95"
          >
            View All Jobs
          </Link>
        </div>

        {/* HEADING */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">
          Add Job
        </h1>

        <p className="text-center text-gray-600 mb-6 text-sm">
          Add new job openings to your career section.
        </p>

        {/* FORM */}
        <form className="space-y-4">

          {/* JOB TITLE */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Job Title</label>
            <input
              type="text"
              value={add.title}
              placeholder="Frontend Developer"
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100 
                focus:bg-white focus:outline-none text-sm"
              onChange={(e) => setAdd({ ...add, title: e.target.value })}
            />
          </div>

          {/* JOB TYPE */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Job Type</label>
            <select
              value={add.jobtype}
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100 
                focus:bg-white focus:outline-none text-sm"
              onChange={(e) => setAdd({ ...add, jobtype: e.target.value })}
            >
              <option value="">Select Job Type</option>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Internship</option>
              <option>Contract</option>
            </select>
          </div>

          {/* EXPERIENCE */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Experience</label>
            <input
              type="text"
              value={add.experience}
              placeholder="1-2 years / Fresher"
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100 
                focus:bg-white focus:outline-none text-sm"
              onChange={(e) => setAdd({ ...add, experience: e.target.value })}
            />
          </div>

          {/* SKILLS */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Skills Required</label>
            <input
              type="text"
              value={add.skills}
              placeholder="React, JS, Communication..."
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100 
                focus:bg-white focus:outline-none text-sm"
              onChange={(e) => setAdd({ ...add, skills: e.target.value })}
            />
          </div>

          {/* LOCATION */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Location</label>
            <input
              type="text"
              value={add.location}
              placeholder="Bangalore / Remote"
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100 
                focus:bg-white focus:outline-none text-sm"
              onChange={(e) => setAdd({ ...add, location: e.target.value })}
            />
          </div>

          {/* SALARY */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Salary</label>
            <input
              type="text"
              value={add.salary}
              placeholder="₹15,000 - ₹30,000"
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100 
                focus:bg-white focus:outline-none text-sm"
              onChange={(e) => setAdd({ ...add, salary: e.target.value })}
            />
          </div>

          {/* SUBMIT BUTTON */}
          <div className="text-center pt-3">
            <button
              type="button"
              className="bg-black text-white px-10 py-2 rounded-full text-sm 
                hover:bg-gray-800 active:scale-95 transition shadow"
              onClick={handleAddCareer}
            >
              Submit
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddJob;
