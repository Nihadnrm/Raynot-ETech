import React, { useEffect, useState } from "react";
import { getServiceApi } from "../services/AllApi";
import { Link } from "react-router-dom";
import { deleteServiceApi } from "../services/AllApi";

const AllService = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllServices();
  }, []);

  const fetchAllServices = async () => {
    try {
      const response = await getServiceApi();
      if (response.status === 200) {
        setServices(response.data);
      }
    } catch (err) {
      console.log("Error fetching services", err);
    } finally {
      setLoading(false);
    }
  };

  const handledelete=async(id)=>{
    const response=await deleteServiceApi(id)
    if(response.status===200){
        alert("deleted success")
        fetchAllServices()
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
          All Services
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
          Explore all services offered by Raynott E-Tech.
        </p>
      </section>

      {/* SERVICE GRID */}
      <section className="py-16 px-6 md:px-16 lg:px-24">

        {loading && (
          <p className="text-center text-gray-500 text-lg">Loading services...</p>
        )}

        {!loading && services.length === 0 && (
          <p className="text-center text-gray-500 text-lg">No services found.</p>
        )}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-black rounded-2xl shadow-lg p-6
              hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* UNIFORM IMAGE BOX */}
              <div className="w-full h-32 bg-gray-100 border border-gray-300 rounded-xl flex items-center justify-center overflow-hidden mb-4">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-contain p-2"
                />
              </div>

              <h3 className="text-xl font-bold mb-2 text-center">{service.title}</h3>

              <p className="text-gray-700 text-sm leading-relaxed text-center mb-4">
                {service.description}
              </p>

              {/* DELETE BUTTON (NO FUNCTION) */}
              <button
                className="mt-auto bg-red-600 text-white py-2 rounded-lg text-sm font-semibold 
                hover:bg-red-700 transition shadow"
                onClick={()=>handledelete(service._id)}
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

export default AllService;
