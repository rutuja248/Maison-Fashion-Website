import React from "react";
import shippingTruck from "/images/truck.png";

const Benefits = () => {
  const benefits = [
    { id: 1, img: "/images/truck.png", heading: "Free Shipping", subheading: "On Orders Over $50" },
    { id: 2, img: "/images/corner-down-left.png", heading: "Easy Returns", subheading: "Within 30 Days" },
    { id: 3, img: "/images/check-square.png", heading: "Premium Quality", subheading: "Always" },
    { id: 4, img: "/images/life-buoy.png", heading: "24/7 Customer Support", subheading: "We're Here to Help" },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 justify-between md:px-10 px-5 py-10 2xl:mx-70 md:pt-20">
      {benefits.map((benefit, index) => (
        <div key={index} className="flex items-center gap-4 w-full">
          <img src={benefit.img} alt="" className="w-10 h-10" />
          <div>
            <h3 className="font-bold ">{benefit.heading}</h3>
            <p className="text-lg">{benefit.subheading}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Benefits;
