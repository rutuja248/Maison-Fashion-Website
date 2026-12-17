import React from "react";
import { ArrowRight } from "lucide-react";

import aboutImg from "/images/about-img.png";
const About = () => {
  return (
    <div className="md:px-10 px-5 2xl:mx-70 font-light md:flex gap-15 md:pt-20 py-10">
      <div className="md:w-3/6">
        <img src={aboutImg} alt="" className="w-260" />
      </div>
      <div className="md:w-2/6 flex flex-col gap-5">
        <p className="font-light text-xl">ABOUT MAISON</p>
        <h3 className="font-playfair text-5xl lg:text-4xl 2xl:text-6xl">
          More Than a Brand-A Lifestyle
        </h3>
        <p className="font-light text-xl">
          At Maison, we believe fashion is more than what you wear- it's how you
          express yourself. Our collections are designed for the modern
          individual who values quality, elegance, and effortless style.
        </p>
        <button className="bg-white flex text-black md:w-[30%] w-[50%] justify-center py-4 rounded-sm items-center gap-2 px-5 lg:w-[70%] md:flex 2xl:text-2xl border border-[#A18B78]">
          Our Story <ArrowRight />
        </button>
      </div>
      <div className="md:w-1/6 md:pl-10 grid grid-cols-2 pt-5 md:flex flex-col gap-2 md:border-l">
        <div>
          <h2 className="font-playfair text-3xl lg:text-4xl">
            10K+
          </h2>
          <p className="font-light text-xl">Happy Customers</p>
        </div>
        <div>
          <h2 className="font-playfair text-3xl lg:text-4xl">
            50+
          </h2>
          <p className="font-light text-xl">Countries</p>
        </div>
        <div>
          <h2 className="font-playfair text-3xl lg:text-4xl">
            98%
          </h2>
          <p className="font-light text-xl">Satisfaction Rate</p>
        </div>
      </div>
    </div>
  );
};

export default About;
