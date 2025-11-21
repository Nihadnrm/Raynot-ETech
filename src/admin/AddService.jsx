import React, { useState } from "react";
import { Link } from "react-router-dom";
import { addServiceApi } from "../services/AllApi";

const AddService = () => {
  const [addservice, setAddService] = useState({
    title: "",
    description: "",
    image: "",
  });

  const handleAddservice = async () => {
    if (!addservice.title || !addservice.description || !addservice.image) {
      alert("All fields are required!");
      return;
    }

    try {
      const response = await addServiceApi(addservice);

      if (response.status === 200) {
        alert("Service added successfully!");
        setAddService({ title: "", description: "", image: "" });
      } else {
        alert("Something went wrong!");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Error adding service.");
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 text-black flex justify-center items-start py-16 px-4">

      {/* WRAPPER CARD */}
      <div className="w-full max-w-xl bg-white border border-gray-300 shadow-lg rounded-xl p-6 md:p-8 hover:shadow-2xl transition duration-300">

        {/* TOP BUTTONS */}
        <div className="flex justify-between items-center mb-4">
          
          {/* BACK */}
          <Link
            to="/admin"
            className="inline-flex items-center text-sm font-medium text-black hover:opacity-70 transition"
          >
            <span className="text-lg mr-2">←</span> Back
          </Link>

          {/* ALL SERVICES */}
          <Link
            to="/adminAllservice"
            className="text-sm font-semibold bg-black text-white px-4 py-2 rounded-full 
            hover:bg-gray-800 transition active:scale-95"
          >
            View All Services
          </Link>
        </div>

        {/* HEADING */}
        <h1 className="text-2xl md:text-3xl font-extrabold text-center mb-2 tracking-wide">
          Add Service
        </h1>

        <p className="text-center text-gray-600 mb-6 text-sm md:text-base">
          Add a new service to the Raynott E-Tech platform.
        </p>

        {/* FORM */}
        <form className="space-y-5">

          {/* TITLE */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Service Title</label>
            <input
              type="text"
              value={addservice.title}
              placeholder="Enter title (e.g. Web Development)"
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100 
              focus:bg-white focus:outline-none text-sm"
              onChange={(e) =>
                setAddService({ ...addservice, title: e.target.value })
              }
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Short Description</label>
            <textarea
              rows="3"
              value={addservice.description}
              placeholder="Enter service description..."
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100 
              focus:bg-white focus:outline-none resize-none text-sm"
              onChange={(e) =>
                setAddService({ ...addservice, description: e.target.value })
              }
            ></textarea>
          </div>

          {/* IMAGE URL */}
          <div>
            <label className="block font-semibold mb-1 text-sm">Service Icon (URL)</label>
            <input
              type="text"
              value={addservice.image}
              placeholder="https://example.com/icon.png"
              className="w-full border border-black rounded-lg px-3 py-2 bg-gray-100 
              focus:bg-white focus:outline-none text-sm"
              onChange={(e) =>
                setAddService({ ...addservice, image: e.target.value })
              }
            />
          </div>

          {/* SUBMIT BUTTON */}
          <div className="text-center pt-3">
            <button
              type="button"
              onClick={handleAddservice}
              className="bg-black text-white px-10 py-2 rounded-full text-sm font-medium
              hover:bg-gray-800 active:scale-95 transition-all shadow-md"
            >
              Add Service
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddService;
