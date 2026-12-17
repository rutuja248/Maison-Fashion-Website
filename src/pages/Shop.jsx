import React, { useState } from "react";
import Navbar from "../components/Navbar";
import hero from "/images/shop-hero.png";
import Footer from "../components/Footer";
import { ArrowRight } from "lucide-react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const Shop = () => {
  const [showAll, setShowAll] = useState(false);
  const categories = [
    { id: 1, img: "/images/dresses.png", heading: "Dresses" },
    { id: 2, img: "/images/tops.png", heading: "Tops" },
    { id: 3, img: "/images/jackets.png", heading: "Jackets" },
    { id: 4, img: "/images/denim.png", heading: "Denim" },
    { id: 5, img: "/images/shoes.png", heading: "Shoes" },
    { id: 6, img: "/images/trousers.png", heading: "Trousers" },
    { id: 7, img: "/images/skirts.png", heading: "Skirts" },
  ];

  const recommendedItems = [
    {
      id: 1,
      img: "/images/blazer.png",
      heading: "Beige Blazer for Women",
      price: "$199", originalPrice:"$390", new:"NEW!"
    },
    {
      id: 2,
      img: "/images/men-category.png",
      heading: "Black blazer for men",
      price: "$290", originalPrice:"$390"
    },
    {
      id: 3,
      img: "/images/jackets.png",
      heading: "Cinamon Puffer Jacket for Men",
      price: "$210", originalPrice:"$390"
    },
    {
      id: 4,
      img: "/images/pants.png",
      heading: "Black Trousers for Women",
      price: "$300", originalPrice:"$390"
    },
    {
      id: 5,
      img: "/images/shoes.png",
      heading: "Multicolor Design",
      price: "$400", originalPrice:"$390"
    },
    {
      id: 6,
      img: "/images/trousers.png",
      heading: "Men sand color Trousers",
      price: "$350", originalPrice:"$390"
    },
    {
      id: 7,
      img: "/images/dress.png",
      heading: "Black work wear Dress",
      price: "$410", originalPrice:"$390"
    },
    {
      id: 8,
      img: "/images/skirts.png",
      heading: "Co-ord set for women",
      price: "$450", originalPrice:"$390"
    },
    {
      id: 9,
      img: "/images/blazer.png",
      heading: "Beige Blazer for Women",
      price: "$199",originalPrice:"$390"
    },
    {
      id: 10,
      img: "/images/men-category.png",
      heading: "Black blazer for men",
      price: "$290",originalPrice:"$390"
    },
    {
      id: 11,
      img: "/images/jackets.png",
      heading: "Cinamon Puffer Jacket for Men",
      price: "$210", originalPrice:"$390"
    }, 
    {
      id: 12,
      img: "/images/pants.png",
      heading: "Black Trousers for Women",
      price: "$300", originalPrice:"$390"
    },
  ];
  return (
    <div>
      <Navbar />
      <div>
        <h1 className="flex justify-center text-4xl px-10 md:text-6xl pt-10">
          Discover Your Style
        </h1>
        <p className="text-center text-2xl md:text-3xl pt-5 pb-10 px-10">
          Explore our curated collection of timeless essentials and contemporary
          styles. <br />
          Find the perfect pieces to express your individuality and elevate your
          everyday wardrobe.
        </p>
        <img
          src={hero}
          alt="hero-shop"
          className="w-full md:h-[60vh] object-cover"
        />

        <div className="justify-between md:px-10 px-5 py-10 2xl:mx-70 grid grid-cols-4 md:grid-cols-7 gap-5 md:py-20">
          {categories.map((category, index) => (
            <div key={index} className="flex flex-col ">
              <img
                src={category.img}
                alt=""
                className="w-full aspect-square rounded-full object-cover"
              />
              <h2 className="flex justify-center pt-5 2xl:text-2xl text-sm">
                {category.heading}
              </h2>
            </div>
          ))}
        </div>
        <h2 className="md:px-10 px-5 2xl:mx-70 2xl:text-4xl">
          Recommended for you
        </h2>

        <div className="justify-between md:px-10 px-5 py-10 2xl:mx-70 grid grid-cols-2 md:grid-cols-4 gap-5">
          {recommendedItems
            .slice(0, showAll ? recommendedItems.length : 8)
            .map((recommendedItem) => (
              <div key={recommendedItem.id} className="flex flex-col">
                <img
                  src={recommendedItem.img}
                  alt={recommendedItem.heading}
                  className="w-full aspect-square object-cover"
                />

                <h2 className="pt-5 text-xl font-light">
                  {recommendedItem.heading}
                </h2>
                <div className="flex gap-3 items-end">
                <p className="text-xl font-bold">
                  {recommendedItem.price}
                </p>
                <p className="text-xl text-[#5f5f5f] line-through">{recommendedItem.originalPrice}</p>
                <p className="text-xl text-[#d00c37] font-extrabold">{recommendedItem.new}</p>
                </div>
              </div>
            ))}
        </div>

        <div className="flex justify-end px-5 mb-10 2xl:mx-70 md:px-10">
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-black text-white md:w-[20%] w-[50%] 2xl:w-[20%] flex justify-center py-4 rounded-sm items-center gap-2 px-5 2xl:text-2xl"
          >
            {showAll ? "Show less" : "Show all"}
             {showAll ? <FaChevronUp /> : <FaChevronDown />}
          </button>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Shop;
