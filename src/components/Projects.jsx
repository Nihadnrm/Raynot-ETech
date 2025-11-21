import React from "react";
import { getprojectApi } from "../services/AllApi";
import { useState,useEffect } from "react";




const Projects = () => {

    useEffect(()=>{
         handleGetproject()
    },[])

const[projects,setprojects]=useState([])

const handleGetproject=async()=>{
    const response=await getprojectApi()
    if(response.status===200){
        setprojects(response.data)
    }
    else{
        console.log("error")
    }
    

}

  
  return (
    <div className="w-full bg-white text-black">

      {/* HEADER */}
      <section className="bg-black text-white py-16 text-center">
        <h1 className="text-4xl font-extrabold tracking-wide">Our Projects</h1>
        <p className="text-gray-300 mt-3 max-w-xl mx-auto">
          Explore our latest tech-driven innovations, upgrades, and solutions.
        </p>
      </section>

      {/* PROJECT LIST */}
      <section className="py-16 px-6 md:px-16 lg:px-24">
        <div className="grid gap-12 max-w-6xl mx-auto sm:grid-cols-2 md:grid-cols-3">
          
          {projects.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-black rounded-2xl overflow-hidden 
              shadow-sm hover:shadow-xl transition cursor-pointer"
            >
              <img
                src={item.image}
                alt=""
                className="w-full h-48 object-cover grayscale hover:grayscale-0 transition"
              />

              <div className="p-5">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.description}
                </p>
                <p className="text-black text-sm leading-relaxed font-semibold py-5">
                  Category : <span className="text-sky-600">{item.category}</span>
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
};

export default Projects;
