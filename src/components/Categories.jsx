import { ArrowRight } from "lucide-react";
import React from "react";

const Categories = () => {
  const categories = [
    { id: 1, img: "/images/women-category.png", title: "Women", button: "Shop Now" },
    { id: 2, img: "/images/men-category.png", title: "Men", button: "Shop Now" },
    { id: 3, img: "/images/accessories-category.png", title: "Accessories", button: "Shop Now" },
    { id: 4, img: "/images/footwear-category.png", title: "Footwear", button: "Shop Now" },
  ];
  return (
    <div className="md:px-10 px-5 2xl:mx-70 font-light md:pt-20">
      <div className="md:flex gap-5 items-center justify-between">
        <div className="flex flex-col gap-5 pb-5">
        <p className="font-light text-xl">SHOP BY CATEGORY</p>
        <h1 className="font-playfair text-5xl lg:text-4xl 2xl:text-6xl">
          Explore Our <br />
          Collections
        </h1>
        <p className="text-xl 2xl:text-2xl">
          Find your perfect style from our curated collections.
        </p>
        <button className="bg-white flex text-black md:w-[40%] w-[50%] justify-center py-4 rounded-sm items-center gap-2 px-5 lg:w-[70%] md:flex 2xl:text-2xl border border-[#A18B78]">
          Browse All <ArrowRight />
        </button>
        </div>
        <div className="md:flex gap-4 grid grid-cols-2">
        {categories.map((category) => (
          <div key={category.id} className="relative h-40 w-40 overflow-hidden rounded-lg">
            <img
              src={category.img}
              alt={category.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col justify-end gap-1 bg-linear-to-t from-black/60 to-transparent p-4 text-white">
              <h2 className="text-2xl">{category.title}</h2>
              <p className="flex items-center gap-1 text-sm">
                {category.button} <ArrowRight size={16} />
              </p>
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
