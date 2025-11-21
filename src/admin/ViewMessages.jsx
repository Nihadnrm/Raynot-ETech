import React from "react";
import { Link } from "react-router-dom";
import { getContactApi } from "../services/AllApi";
import { useState,useEffect } from "react";



const ViewMessages = () => {

 useEffect(()=>{
  handleGetmessage()
 },[])

 const[data,setdata]=useState([])

 const handleGetmessage=async()=>{
  const res=await getContactApi()
   if(res.status===200){
    setdata(res.data)
  }
  else{
    console.log("error")
  }
 }



  return (
    <div className="w-full min-h-screen bg-gray-50 text-black flex justify-center items-start py-16 px-4">

      {/* MAIN WRAPPER */}
      <div className="w-full max-w-5xl bg-white border border-gray-300 shadow-lg rounded-xl p-6 md:p-8
                      hover:shadow-xl transition">

        {/* BACK BUTTON */}
        <Link
          to="/admin"
          className="inline-flex items-center text-sm font-medium text-black mb-4 hover:opacity-70 transition"
        >
          <span className="text-lg mr-2">←</span> Back
        </Link>

        {/* HEADING */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">
          View Messages
        </h1>

        <p className="text-center text-gray-600 mb-6 text-sm">
          Review all customer messages submitted through the contact page.
        </p>

        {/* TABLE WRAPPER */}
        <div className="overflow-x-auto">
          <table className="w-full border border-black text-sm rounded-lg">

            {/* TABLE HEADER */}
            <thead className="bg-black text-white text-xs md:text-sm">
              <tr>
                <th className="border border-gray-600 px-3 py-2 text-left">Name</th>
                <th className="border border-gray-600 px-3 py-2 text-left">Email</th>
                <th className="border border-gray-600 px-3 py-2 text-left">Phone</th>
                <th className="border border-gray-600 px-3 py-2 text-left">Message</th>
              </tr>
            </thead>

            {/* SAMPLE DATA */}
            <tbody>
              {
                data.length>0?
                data.map((item,index)=>(
                  <tr className="hover:bg-gray-100 transition">
                <td className="border border-gray-300 px-3 py-2">{item.name}</td>
                <td className="border border-gray-300 px-3 py-2">{item.email}</td>
                <td className="border border-gray-300 px-3 py-2">{item.phone}</td>
                <td className="border border-gray-300 px-3 py-2">
                 {item.message}
                </td>
              </tr>
                ))
                :
                <tr><td>No Data Found</td></tr>
              }

             

              

            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default ViewMessages;
