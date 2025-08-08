import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Writearticle from "./pages/Writearticle";
import BlogTitles from "./pages/BlogTitles";
import Home from "./pages/Home";
import Generateimages from "./pages/Generateimages";
import Removebackground from "./pages/Removebackground";
import Removeobject from "./pages/Removeobject";
import Reviewresume from "./pages/Reviewresume";
import Community from "./pages/Community";
import Navbar from "./components/Navbar";
import { useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";
import {Toaster} from 'react-hot-toast'

const App = () => {
  return (
    <div>
      <Toaster/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="write-article" element={<Writearticle />} />
          <Route path="blog-titles" element={<BlogTitles />} />
          <Route path="generate-images" element={<Generateimages />} />
          <Route path="remove-background" element={<Removebackground />} />
          <Route path="remove-object" element={<Removeobject />} />
          <Route path="review-resume" element={<Reviewresume />} />
          <Route path="community" element={<Community />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
