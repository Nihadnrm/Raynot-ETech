import { useState } from 'react'
import './App.css'
import { useLocation } from 'react-router-dom'
import { Routes,Route } from 'react-router-dom'
import Home from './components/Home'
import Navbar from './components/Navbar'
import About from './components/About'
import Service from './components/Services'
import Projects from './components/Projects'
import Careers from './components/Careers'
import Contact from './components/Contact'
import AdminHome from './admin/AdminHome'
import AddService from './admin/AddService'
import AddProject from './admin/AddProject'
import AddJob from './admin/AddJob'
import ViewMessages from './admin/ViewMessages'
import ViewJobApplications from './admin/ViewJobApplicatins'
import AllProjects from './admin/AllProject'
import AllService from './admin/AllService'
import AllJobs from './admin/AllJobs'
import JobApply from './components/JobApply'
import Footer from './components/Footer'


function App() {
  const Location=useLocation()
  const hideNavbar=
                 location.pathname.startsWith("/admin") ||
                 location.pathname.startsWith("/addservice") ||
                 location.pathname.startsWith("/addproject") ||
                 location.pathname.startsWith("/addjob") ||
                 location.pathname.startsWith("/viewmessages") ||
                 location.pathname.startsWith("/viewjobapplication") ||
                 location.pathname.startsWith("/adminAllservice") ||
                 location.pathname.startsWith("/adminAllprojects") ||
                 location.pathname.startsWith("/adminAlljobs") 


  return (
    <>
        {!hideNavbar && <Navbar />}

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/services' element={<Service/>}/>
      <Route path='/projects' element={<Projects/>}/>
      <Route path='/careers' element={<Careers/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/admin' element={<AdminHome/>}/>
      <Route path='/addservice' element={<AddService/>}/>
      <Route path='/addproject' element={<AddProject/>}/>
      <Route path='/addjob' element={<AddJob/>}/>
      <Route path='/viewmessages' element={<ViewMessages/>}/>
      <Route path='/viewjobapplication' element={<ViewJobApplications/>}/>
      <Route path='/adminAllprojects' element={<AllProjects/>}/>
      <Route path='/adminAllservice' element={<AllService/>}/>
      <Route path='/adminAlljobs' element={<AllJobs/>}/>
      <Route path='/jobapply' element={<JobApply/>}/>

    </Routes>
      {!hideNavbar && <Footer />}

     
    </>
  )
}

export default App
