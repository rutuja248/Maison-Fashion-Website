import { ArrowRight } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../global/Layout";

const Hero = () => {
  const navigate=useNavigate()
  return (

    <div className="md:px-10 2xl:mx-70 2xl:py-40 px-5 py-20 font-light">
      <p className="font-light text-xl 2xl:text-2xl">TIMELESS STYLE. MODERN. YOU.</p>
      <h1 className="text-6xl font-playfair pt-2 md:w-[50%] 2xl:text-8xl">
        Elevate Your <br />
        Everyday Look
      </h1>
      <div className="flex flex-col justify-between gap-5 md:w-[50%]">
        <p className="md:w-[70%] pt-5 text-xl 2xl:text-2xl">
          Discover premium fashion crafted for confidence comfort and class.
        </p>
        <button onClick={() => navigate("/shop")} className="bg-black text-white md:w-[40%] w-[70%] 2xl:w-[50%] flex justify-center py-4 rounded-sm items-center gap-2 px-5 2xl:text-2xl cursor-pointer">
          Shop the Collection <ArrowRight />
        </button>
      </div>
    </div>

  );
};

export default Hero;
