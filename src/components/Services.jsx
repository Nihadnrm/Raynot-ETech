import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getServiceApi } from "../services/AllApi";

const Service = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await getServiceApi();
      if (response.status === 200) {
        setServices(response.data);
      } else {
        setError("Something went wrong while loading services.");
      }
    } catch (err) {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white text-black">
      
      {/* HEADER */}
      <section className="bg-black text-white py-16 text-center px-4">
        <h1 className="text-4xl font-extrabold tracking-wide">
          Our Services
        </h1>
        <p className="text-gray-300 mt-3 max-w-xl mx-auto">
          Raynott E-Tech provides a wide range of innovative tech services for your business and digital needs.
        </p>
      </section>

      {/* SERVICE CARDS */}
      <section className="py-16 px-6 md:px-16 lg:px-24">

        {loading && (
          <p className="text-center text-gray-500 text-lg">Loading services...</p>
        )}

        {error && (
          <p className="text-center text-red-600 text-lg">{error}</p>
        )}

        <div className="grid gap-10 max-w-6xl mx-auto sm:grid-cols-2 md:grid-cols-3">

          {!loading && !error && services.length === 0 && (
            <p className="text-gray-500 col-span-full text-center">
              No services available right now.
            </p>
          )}

          {services.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-black p-8 rounded-2xl shadow-sm
              hover:bg-black hover:text-white transition-all cursor-pointer duration-300 flex flex-col items-center"
            >
              {/* IMAGE BOX (Uniform Size) */}
              <div className="w-24 h-24 mb-5 flex items-center justify-center bg-gray-100 rounded-xl overflow-hidden border border-gray-300">
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-contain"
                />
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-semibold mb-2 text-center">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-700 hover:text-gray-300 text-sm leading-relaxed text-center">
                {item.description}
              </p>
            </div>
          ))}

        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            to="/contact"
            className="border border-black text-black px-6 py-3 rounded-full font-medium 
            hover:bg-black hover:text-white transition duration-300"
          >
            Contact Us for Services
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Service;
