import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LogIn from "pages/Login.jsx";
import SignUp from "pages/SignUp.jsx";
import HomePage from "pages/Homepage.jsx";
import Dashboard from "./Components/Dashboard.jsx";


import 'css/App.css'

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes >
          <Route path="/Login" element={<LogIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>

        <Routes>
        <Route path="/admin" element={<Dashboard />} />
      </Routes>

      
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
