// import reactLogo from './assets/react.svg'
// import { useState } from 'react'
//import viteLogo from '/vite.svg'
// import './App.css'
import Header from "./copmonents/Header";
import Footer from "./copmonents/Footer";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";
import DoctorDashboard from "./pages/DoctorDashBoard";
import SuccessSlip from "./pages/SuccessSlip";
import MyAppointments from "./pages/MyAppointments";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./context/UserContext";




function App() {
  

   return (
    <BrowserRouter>
      <UserProvider>
        <Header />

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/user" element={<UserDashboard />} />
          <Route path="/doctor" element={<DoctorDashboard />} />
          <Route path="/success" element={<SuccessSlip />} />
          <Route path="/my-appointments" element={<MyAppointments />} />
        </Routes>

        <Footer />
      </UserProvider>
    </BrowserRouter>
  );
}

export default App
