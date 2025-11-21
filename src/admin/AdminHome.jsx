import React from "react";
import { Link } from "react-router-dom";

const AdminHome = () => {
  return (
    <div className="w-full h-screen bg-white text-black flex">

      {/* HIDDEN CHECKBOX FOR RESPONSIVE SIDEBAR */}
      <input type="checkbox" id="admin-menu" className="hidden peer" />

      {/* HAMBURGER BUTTON */}
      <label
        htmlFor="admin-menu"
        className="md:hidden fixed top-4 left-4 z-50 bg-black text-white p-3 rounded-lg cursor-pointer 
        active:scale-95 transition flex items-center justify-center"
      >
        <div className="space-y-1">
          <span className="block w-6 h-0.5 bg-white"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
        </div>
      </label>

      {/* SIDEBAR */}
      <aside
        className="w-64 bg-black text-white p-6 flex flex-col space-y-6 fixed h-full 
        -left-64 peer-checked:left-0 transition-all duration-300 
        md:left-0 md:relative md:transition-none"
      >
        <h2 className="text-xl font-bold tracking-wide">Admin Panel</h2>

        <nav className="flex flex-col space-y-4 text-sm">
          <Link to="/addservice"><p className="hover:text-gray-300 cursor-pointer">Add Service</p></Link>
          <Link to="/addproject"><p className="hover:text-gray-300 cursor-pointer">Add Project</p></Link>
          <Link to="/addjob"><p className="hover:text-gray-300 cursor-pointer">Add Job</p></Link>
          <Link to="/viewmessages"><p className="hover:text-gray-300 cursor-pointer">View Messages</p></Link>
          <Link to="/viewjobapplication"><p className="hover:text-gray-300 cursor-pointer">View Job Applications</p></Link>
          <Link to="/"><p className="hover:text-gray-300 cursor-pointer">Exit</p></Link>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 pt-20 px-4 pb-6 md:p-10 bg-white overflow-y-auto mx-auto max-w-5xl">
        
        <h1 className="text-3xl font-bold mb-2 text-center">Welcome, Admin</h1>

        <p className="text-gray-700 mb-10 text-center">
          Manage content and review activity from your admin control panel.
        </p>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">

          {/* CARD WITH LINKS */}
          <Link to="/addservice" className="w-full max-w-xs">
            <div className="bg-white border border-black p-6 rounded-2xl shadow hover:shadow-xl 
            transition cursor-pointer text-center">
              <h3 className="text-xl font-semibold mb-2">Add Service</h3>
              <p className="text-gray-600 text-sm">
                Create and manage services offered by Raynott E-Tech.
              </p>
            </div>
          </Link>

          <Link to="/addproject" className="w-full max-w-xs">
            <div className="bg-white border border-black p-6 rounded-2xl shadow hover:shadow-xl 
            transition cursor-pointer text-center">
              <h3 className="text-xl font-semibold mb-2">Add Project</h3>
              <p className="text-gray-600 text-sm">
                Add portfolio items and showcase completed work.
              </p>
            </div>
          </Link>

          <Link to="/addjob" className="w-full max-w-xs">
            <div className="bg-white border border-black p-6 rounded-2xl shadow hover:shadow-xl 
            transition cursor-pointer text-center">
              <h3 className="text-xl font-semibold mb-2">Add Job</h3>
              <p className="text-gray-600 text-sm">
                Post job openings and update career opportunities.
              </p>
            </div>
          </Link>

          <Link to="/viewmessages" className="w-full max-w-xs">
            <div className="bg-white border border-black p-6 rounded-2xl shadow hover:shadow-xl 
            transition cursor-pointer text-center">
              <h3 className="text-xl font-semibold mb-2">View Messages</h3>
              <p className="text-gray-600 text-sm">
                View customer messages submitted via contact page.
              </p>
            </div>
          </Link>

          <Link to="/viewjobapplication" className="w-full max-w-xs">
            <div className="bg-white border border-black p-6 rounded-2xl shadow hover:shadow-xl 
            transition cursor-pointer text-center">
              <h3 className="text-xl font-semibold mb-2">View Job Applications</h3>
              <p className="text-gray-600 text-sm">
                Check applications submitted by job seekers.
              </p>
            </div>
          </Link>

        </div>
      </main>
    </div>
  );
};

export default AdminHome;
