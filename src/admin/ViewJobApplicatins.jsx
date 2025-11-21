import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getapplyApi } from "../services/AllApi";

const ViewJobApplications = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await getapplyApi();

      if (response.status === 200) {
        setApplications(response.data);
      } else {
        alert("Failed to load applications");
      }
    } catch (error) {
      alert("Server error while loading applications");
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 text-black flex justify-center items-start py-16 px-4">

      {/* MAIN WRAPPER */}
      <div className="w-full max-w-5xl bg-white border border-gray-300 shadow-lg rounded-xl p-6 md:p-8
                      hover:shadow-2xl transition">

        {/* BACK BUTTON */}
        <Link
          to="/admin"
          className="inline-flex items-center text-sm font-medium text-black mb-4 hover:opacity-70 transition"
        >
          <span className="text-lg mr-2">←</span> Back
        </Link>

        {/* HEADING */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">
          Job Applications
        </h1>

        <p className="text-center text-gray-600 mb-6 text-sm">
          Review all job applications submitted on Raynott E-Tech.
        </p>

        {/* TABLE WRAPPER */}
        <div className="overflow-x-auto">
          <table className="w-full border border-black text-sm rounded-lg overflow-hidden">

            {/* HEADER */}
            <thead className="bg-black text-white">
              <tr>
                <th className="border border-gray-600 px-3 py-2 text-left">Name</th>
                <th className="border border-gray-600 px-3 py-2 text-left">Email</th>
                <th className="border border-gray-600 px-3 py-2 text-left">Phone</th>
                <th className="border border-gray-600 px-3 py-2 text-left">Position</th>
              </tr>
            </thead>

            <tbody>
              {applications.length > 0 ? (
                applications.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-100 transition">
                    <td className="border border-gray-300 px-3 py-2">{item.name}</td>
                    <td className="border border-gray-300 px-3 py-2">{item.email}</td>
                    <td className="border border-gray-300 px-3 py-2">{item.phone}</td>
                    <td className="border border-gray-300 px-3 py-2">{item.position}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center text-gray-500 py-4 border border-gray-300"
                  >
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
};

export default ViewJobApplications;
