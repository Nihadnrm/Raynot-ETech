import React, { useEffect, useState } from "react";
import { getprojectApi } from "../services/AllApi";
import { Link } from "react-router-dom";
import { deleteprojectApi } from "../services/AllApi";

const AllProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await getprojectApi();
      if (response.status === 200) {
        setProjects(response.data);
      }
    } catch (err) {
      console.log("Error fetching projects", err);
    } finally {
      setLoading(false);
    }
  };


  const handledeleteProject=async(id)=>{
    const response=await deleteprojectApi(id)
    if(response.status===200){
        alert("deleted success")
        fetchProjects()
    }
    else{
        alert("error")}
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
          Our Projects
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
          Explore all the innovative projects completed by Raynott E-Tech.
        </p>
      </section>

      {/* PROJECT GRID */}
      <section className="py-16 px-6 md:px-16 lg:px-24">
        {loading && (
          <p className="text-center text-gray-500 text-lg">Loading projects...</p>
        )}

        {!loading && projects.length === 0 && (
          <p className="text-center text-gray-500 text-lg">
            No projects found.
          </p>
        )}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white border border-black rounded-2xl shadow-lg overflow-hidden
              hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 cursor-pointer relative"
            >
              

              {/* IMAGE */}
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={project.image}
                  className="w-full h-full object-cover hover:scale-110 transition-all duration-500"
                  alt=""
                />
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>

                <p className="text-gray-700 text-sm leading-relaxed mb-3">
                  {project.description.substring(0, 100)}...
                </p>

                <span className="inline-block mt-2 px-3 py-1 bg-black text-white text-xs rounded-full">
                  {project.category}
                </span>
              </div>
              {/* DELETE BUTTON (NO FUNCTION) */}
              <button
                className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 text-xs rounded-full
                hover:bg-red-700 transition shadow"
                onClick={()=>handledeleteProject(project._id)}
              >
                Delete
              </button>
            </div>
          ))}

        </div>
      </section>
    </div>
  );
};

export default AllProjects;
