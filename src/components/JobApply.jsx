import React, { useEffect, useState } from "react";
import { addapplyApi } from "../services/AllApi";
import { useNavigate } from "react-router-dom";

const JobApply = () => {
  const navigate = useNavigate();

  const [job, setJob] = useState(null);

  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
  });

  // Load selected job from localStorage
  useEffect(() => {
    const jobdata = JSON.parse(localStorage.getItem("job"));
    if (jobdata) {
      setJob(jobdata);

      // Auto-fill job position
      setData((prev) => ({ ...prev, position: jobdata.title }));
    }
  }, []);

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.name || !data.email || !data.phone) {
      alert("Please fill all fields.");
      return;
    }

    try {
      const response = await addapplyApi(data);

      if (response.status === 200 || response.status === 201) {
        alert("Application submitted successfully!");

        // Redirect to home after success
        navigate("/");

      } else {
        alert("Failed to submit application.");
      }
    } catch (error) {
      alert("Server error while submitting application.");
    }
  };

  return (
    <div className="w-full bg-white text-black">

      {/* HEADER */}
      <section className="bg-black text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
          Apply for a Job
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
          Join Raynott E-Tech and help build the future of technology.
        </p>
      </section>

      {/* MAIN SECTION */}
      <section className="py-16 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

          {/* LEFT — JOB DETAILS */}
          <div className="bg-white border border-black p-8 rounded-3xl shadow-lg">
            <h2 className="text-3xl font-bold mb-4">Job Details</h2>

            {job ? (
              <div className="space-y-3 text-gray-800">

                <p><span className="font-semibold">Position:</span> {job.title}</p>
                <p><span className="font-semibold">Job Type:</span> {job.jobtype}</p>
                <p><span className="font-semibold">Experience:</span> {job.experience}</p>
                <p><span className="font-semibold">Skills:</span> {job.skills}</p>
                <p><span className="font-semibold">Location:</span> {job.location}</p>
                <p><span className="font-semibold">Salary:</span> {job.salary}</p>

                <img
                  src="https://source.unsplash.com/600x400/?office,team"
                  alt="office"
                  className="rounded-xl mt-6 shadow-lg"
                />
              </div>
            ) : (
              <p className="text-gray-500">No job selected.</p>
            )}
          </div>

          {/* RIGHT — APPLICATION FORM */}
          <div className="bg-white border border-black p-10 rounded-3xl shadow-lg">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Application Form</h2>

            <form className="grid gap-6" onSubmit={handleSubmit}>
              
              <input
                type="text"
                placeholder="Full Name"
                className="border border-black px-4 py-3 rounded-lg"
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
              />

              <input
                type="email"
                placeholder="Email"
                className="border border-black px-4 py-3 rounded-lg"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
              />

              <input
                type="text"
                placeholder="Phone"
                className="border border-black px-4 py-3 rounded-lg"
                value={data.phone}
                onChange={(e) => setData({ ...data, phone: e.target.value })}
              />

              <input
                type="text"
                readOnly
                value={data.position}
                className="border border-black px-4 py-3 rounded-lg bg-gray-100"
              />

              <button
                type="submit"
                className="bg-black text-white py-3 rounded-full mt-4 hover:bg-gray-900 transition"
              >
                Submit Application
              </button>

            </form>
          </div>

        </div>
      </section>

    </div>
  );
};

export default JobApply;
