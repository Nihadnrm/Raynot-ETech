import React, { useEffect, useState } from "react";
import { getCareerApi } from "../services/AllApi";
import { useNavigate } from "react-router-dom";

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    fetchCareers();
  }, []);

  const fetchCareers = async () => {
    try {
      const response = await getCareerApi();
      if (response.status === 200) {
        setJobs(response.data);
      }
    } catch (err) {
      console.log("Error loading jobs");
    }
  };

  const jobapplying = (item) => {
    // SAVE CORRECT DATA
    localStorage.setItem("job", JSON.stringify(item));
    nav("/jobapply");
  };

  return (
    <div className="w-full bg-white text-black">

      {/* HEADER */}
      <section className="bg-black text-white py-16 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
          Careers at Raynott E-Tech
        </h1>
        <p className="text-gray-300 mt-4 max-w-xl mx-auto">
          Join our team and grow with the future of digital innovation.
        </p>
      </section>

      {/* JOB CARDS */}
      <section className="py-16 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2 md:grid-cols-3">

          {jobs.length === 0 && (
            <p className="text-center col-span-full text-gray-500 text-lg">
              Loading jobs...
            </p>
          )}

          {jobs.map((item, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-300 p-6 rounded-2xl shadow-md
              hover:shadow-2xl hover:border-black transition-all duration-300 cursor-pointer
              transform hover:-translate-y-2 hover:scale-[1.04]"
            >
              <div className="w-full flex justify-center mb-5">
                <div className="w-14 h-14 rounded-xl bg-black text-white flex items-center justify-center 
                  text-2xl shadow-lg group-hover:bg-white group-hover:text-black group-hover:border 
                  group-hover:border-black transition-all">
                  💼
                </div>
              </div>

              <h3 className="text-xl font-bold text-center mb-4">
                {item.title}
              </h3>

              <div className="space-y-2 text-sm text-gray-700">

                <p><span className="font-semibold">Type:</span> {item.jobtype}</p>
                <p><span className="font-semibold">Skills:</span> {item.skills}</p>
                <p><span className="font-semibold">Experience:</span> {item.experience}</p>
                <p><span className="font-semibold">Location:</span> {item.location}</p>
                <p><span className="font-semibold">Salary:</span> {item.salary}</p>

              </div>

              <button
                onClick={() => jobapplying(item)}
                className="mt-6 w-full border border-black px-4 py-2 rounded-full
                hover:bg-black hover:text-white transition-all duration-300 active:scale-95"
              >
                Apply Now
              </button>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
};

export default Careers;
