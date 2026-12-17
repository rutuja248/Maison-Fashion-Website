
import { Heart } from "lucide-react";
import React, { useState } from "react";

const Bestsellers = () => {
  const bestsellers = [
    {
      id: 1,
      img: "/images/jackets.png",
      name: "Cinamon Jacket",
      price: "$129",
    },
    {
      id: 2,
      img: "/images/dress.png",
      name: "Elegant Midi Dress",
      price: "$89",
    },
    {
      id: 3,
      img: "/images/skirts.png",
      name: "Co-ord Set",
      price: "$79",
    },
    {
      id: 4,
      img: "/images/pants.png",
      name: "Wide Leg Trousers",
      price: "$99",
    },
  ];

  // Store IDs of liked products
  const [likedProducts, setLikedProducts] = useState(new Set());

  // Store the ID of the product being animated
  const [animatedProduct, setAnimatedProduct] = useState(null);

  const handleLike = (id) => {
    setLikedProducts((prev) => {
      const updatedLikes = new Set(prev);

      if (updatedLikes.has(id)) {
        updatedLikes.delete(id);
      } else {
        updatedLikes.add(id);
      }

      return updatedLikes;
    });

    // Animate only the clicked heart
    setAnimatedProduct(id);
  };

  return (
    <div className="md:px-10 px-5 2xl:mx-70 font-light md:flex gap-15 md:pt-20 pt-10 justify-between items-center py-10">

      <div className="flex flex-col gap-5">
        <p className="font-light text-xl">FEATURED PRODUCTS</p>

        <h3 className="font-playfair text-5xl lg:text-4xl 2xl:text-6xl">
          Our <br />
          Bestsellers
        </h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        {bestsellers.map((bestseller) => {

          const isLiked = likedProducts.has(bestseller.id);

          return (
            <div key={bestseller.id} className="relative w-full">

              <div className="relative">

                {/* Wishlist Heart */}
                <button
                  onClick={() => handleLike(bestseller.id)}
                  aria-label={
                    isLiked
                      ? "Remove from wishlist"
                      : "Add to wishlist"
                  }
                  aria-pressed={isLiked}
                  className="absolute top-3 right-3 z-10"
                >
                  <Heart
                    size={22}
                    className={`cursor-pointer transition-colors duration-300 ${
                      isLiked
                        ? "fill-red-500 text-red-500"
                        : "fill-transparent text-black"
                    } ${
                      animatedProduct === bestseller.id
                        ? "animate-heart"
                        : ""
                    }`}
                    onAnimationEnd={() => setAnimatedProduct(null)}
                  />
                </button>

                {/* Product Image */}
                <img
                  src={bestseller.img}
                  alt={bestseller.name}
                  className="h-50 w-full object-cover rounded-xl"
                />

              </div>

              {/* Product Details */}
              <div className="flex flex-col p-3">
                <h2 className="md:text-2xl">
                  {bestseller.name}
                </h2>

                <p className="font-bold md:text-2xl">
                  {bestseller.price}
                </p>
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
};

export default Bestsellers;
