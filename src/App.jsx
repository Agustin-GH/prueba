import React from "react";

import { Routes, Route, Navigate } from "react-router-dom";
import Blog from "./pages/blog";
import Home from "./pages/home";
import Works from "./pages/works";
import Contact from "./pages/contact";
import Splash from "./pages/splash";
import Technologies from "./pages/technologies";
import Curriculum from "./pages/curriculum";
import "./styles/style.css";

const App = () => {

  return (
    <>
      <Routes>
          <Route path="/" element={<Navigate to="/splash" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/works" element={<Works />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/splash" element={<Splash />} />
          <Route path="/technologies" element={<Technologies />} />
          <Route path="/curriculum" element={<Curriculum />} />
      </Routes>
    </>
  )
}

export default App
