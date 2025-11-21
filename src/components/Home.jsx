import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getServiceApi, getprojectApi } from "../services/AllApi";

const Home = () => {

  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchServices();
    fetchProjects();
  }, []);

  // === GET ONLY 3 SERVICES ===
  const fetchServices = async () => {
    try {
      const response = await getServiceApi();
      if (response.status === 200) {
        setServices(response.data.slice(0, 3));
      }
    } catch (err) {
      console.log("Error fetching services", err);
    }
  };

  // === GET ONLY 3 PROJECTS ===
  const fetchProjects = async () => {
    try {
      const response = await getprojectApi();
      if (response.status === 200) {
        setProjects(response.data.slice(0, 3));
      }
    } catch (err) {
      console.log("Error fetching projects", err);
    }
  };

  return (
    <div className="w-full bg-white text-black">

      {/* ============================ HERO SECTION ============================ */}
      <section className="w-full flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-24 bg-black text-white">

        {/* LEFT TEXT */}
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Empowering Your Digital Lifestyle
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-lg">
            Raynott E-Tech brings modern gadgets, tech services, and elite digital solutions.
          </p>

          <div className="flex gap-4">
            <Link
              to="/careers"
              className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
            >
              Careers
            </Link>

            <Link
              to="/services"
              className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
            >
              Our Services
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE FIXED — WORKING IMAGE */}
        <div className="md:w-1/2 mt-10 md:mt-0">
          <img
            src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29tcGFueSUyMGJ1aWxkaW5nfGVufDB8fDB8fHww"
            className="rounded-2xl shadow-xl grayscale hover:grayscale-0 transition"
            alt="Tech Hero"
          />
        </div>
      </section>

      {/* ============================ ABOUT SECTION ============================ */}
      <section className="py-20 px-8 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT IMAGE */}
          <div>
            <img
              src="https://uploads-ssl.webflow.com/6410c4927a4ae326761f2b26/64a789af1db37c1c5db56dcc_untold-seed-stories-first-500-days-of-urban-company-in-dusty-red-64a789a86f1d2.webp"
              className="rounded-2xl shadow-lg"
              alt="About Us"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Raynott E-Tech specializes in premium gadgets, repair services, 
              accessories, and custom digital solutions. Our focus is on quality, 
              innovation, and a seamless customer experience.
            </p>
            <Link
              to="/about"
              className="bg-black text-white px-6 py-3 rounded-full hover:opacity-90 transition"
            >
              Learn More
            </Link>
          </div>

        </div>
      </section>

      {/* ============================ SERVICES (ONLY 3 FROM BACKEND) ============================ */}
      <section className="py-20 px-8 md:px-20 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">What We Do</h2>

        <div className="flex flex-col md:flex-row gap-8 justify-center max-w-6xl mx-auto">

          {services.length === 0 && (
            <p className="text-center w-full text-gray-600">Loading services...</p>
          )}

          {services.map((service, i) => (
            <div
              key={i}
              className="flex-1 bg-white p-8 border border-black rounded-2xl hover:bg-black hover:text-white transition shadow-sm flex flex-col items-center"
            >
              {/* BIGGER IMAGE */}
              <div className="w-28 h-28 md:w-40 md:h-40 mb-4 bg-gray-100 border border-gray-300 rounded-xl flex items-center justify-center overflow-hidden">
                <img
                  src={service.image}
                  alt=""
                  className="w-full h-full object-contain"
                />
              </div>

              <h3 className="text-xl font-semibold mb-2 text-center">
                {service.title}
              </h3>

              <p className="text-gray-700 hover:text-gray-300 text-center text-sm">
                {service.description}
              </p>
            </div>
          ))}

        </div>

        <div className="text-center mt-10">
          <Link
            to="/services"
            className="border border-black text-black px-6 py-3 rounded-full hover:bg-black hover:text-white transition"
          >
            View All Services
          </Link>
        </div>
      </section>

      {/* ============================ PROJECTS (ONLY 3 FROM BACKEND) ============================ */}
      <section className="py-20 px-8 md:px-20 bg-black text-white">
        <h2 className="text-3xl font-bold text-center mb-12">Our Featured Projects</h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {projects.length === 0 && (
            <p className="text-center w-full text-gray-400">Loading projects...</p>
          )}

          {projects.map((p, i) => (
            <div
              key={i}
              className="bg-white text-black rounded-2xl overflow-hidden shadow-xl hover:scale-[1.02] transition"
            >
              <img
                src={p.image}
                className="w-full h-48 object-cover grayscale hover:grayscale-0 transition"
                alt="Project"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <Link
                  to="/projects"
                  className="underline underline-offset-4 hover:text-gray-700"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          ))}

        </div>

        <div className="text-center mt-12">
          <Link
            to="/projects"
            className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            View More Projects
          </Link>
        </div>

      </section>

    </div>
  );
};

export default Home;
