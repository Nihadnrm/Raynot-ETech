import React, { useEffect, useState } from "react";
import { getCareerApi } from "../services/AllApi";
import { deleteCareerApi } from "../services/AllApi";
import { Link } from "react-router-dom";

const AllJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await getCareerApi();
      if (response.status === 200) {
        setJobs(response.data);
      }
    } catch (err) {
      console.log("Error fetching jobs", err);
    } finally {
      setLoading(false);
    }
  };


  const handleDeleteCareer=async(id)=>{
    const response=await deleteCareerApi(id)
    if(response.status===200){
        alert("deleted success")
        fetchJobs()
    }
    else{
        alert("error")  
  }

  }

  return (
    <div className="w-full bg-white text-black">

      {/* HEADER */}
      <section className="bg-black text-white py-16 text-center px-6 relative">

        {/* BACK BUTTON */}
        <Link
          to="/admin"
          className="absolute left-6 top-6 bg-white text-black px-4 py-2 rounded-full font-semibold 
          shadow hover:bg-gray-200 transition"
        >
          ← Back
        </Link>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
          All Job Openings
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
          Manage all current job openings posted on Raynott E-Tech.
        </p>
      </section>

      {/* JOB GRID */}
      <section className="py-16 px-6 md:px-16 lg:px-24">

        {loading && (
          <p className="text-center text-gray-500 text-lg">Loading job data...</p>
        )}

        {!loading && jobs.length === 0 && (
          <p className="text-center text-gray-500 text-lg">No job listings available.</p>
        )}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {jobs.map((job, index) => (
            <div
              key={index}
              className="bg-white border border-black rounded-2xl shadow-lg p-6
              hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col"
            >
              <h3 className="text-xl font-extrabold mb-3 text-center">
                {job.title}
              </h3>

              <p className="text-gray-700 text-sm mb-1">
                <span className="font-semibold">Type:</span> {job.jobtype}
              </p>

              <p className="text-gray-700 text-sm mb-1">
                <span className="font-semibold">Skills:</span> {job.skills}
              </p>

              <p className="text-gray-700 text-sm mb-1">
                <span className="font-semibold">Experience:</span> {job.experience}
              </p>

              <p className="text-gray-700 text-sm mb-1">
                <span className="font-semibold">Location:</span> {job.location}
              </p>

              <p className="text-gray-700 text-sm mb-4">
                <span className="font-semibold">Salary:</span> {job.salary}
              </p>

              {/* DELETE BUTTON (NO FUNCTIONALITY) */}
              <button
                className="mt-auto bg-red-600 text-white py-2 rounded-lg text-sm font-semibold
                hover:bg-red-700 transition shadow"
                onClick={()=>handleDeleteCareer(job._id)}
              >
                Delete Job
              </button>
            </div>
          ))}

        </div>
      </section>
    </div>
  );
};

export default AllJobs;
