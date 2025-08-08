import React from "react";
import gradientBackground from "../assets/gradientBackground.png"; // adjust if needed
import {useNavigate} from 'react-router-dom'
import {assets} from '../assets/assets.js'

const Hero = () => {

  const navigate=useNavigate()
  return (
    <div
      className="px-4 sm:px-20 xl:px32 relative inline-flex flex-col w-full justify-center bg-cover bg-no-repeat min-h-screen"
      style={{ backgroundImage: `url(${gradientBackground})` }}
    >
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl font-semibold mx-autoleading-[1.2] xl:text-6xl">
          Create the amazing content
          <br /> with <span className="text-primary">AI Tools</span>
        </h1>
        <p className="mt-4 max-w-xs sm:max-w-lg 2xl:max-w-xl m-auto max-sm:text-">
          Transform your Content creation with your suite of premium AI Tools.
          Write articles,generate images and enhance your workflow!!
        </p>
      </div>
      <div className="flex flex wrap justify-center gap-4 text-sm max-sm:text-xs">
        <button  onClick={()=>navigate('/ai')} className="bg-primary text-white px-10 py-3 rounded-lg hover:scale-102 active:scale-95 transition cursor-pointer" >Start Creating Now</button>
        <button className="bg-white px-10 py-3 rounded-lg border border-gray-300 hover:scale-102 active:scale-95 transitionn cursor-pointer">Watch Demo</button>
      </div>
      <div className="flex gap-4 mt-8 mx-auto text-gray-600 items-center">
        <img src={assets.user_group} alt="" className="h-8 "  />Trusted by 10k+ people
      </div>
    </div>

  );
};

export default Hero;
