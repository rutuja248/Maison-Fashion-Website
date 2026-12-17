import React from "react";
import {
  FaArrowRight,
  FaInstagram,
  FaPinterest,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#201D1B]">
      <div className="md:px-10 px-5 2xl:mx-70 font-light md:flex gap-15 md:py-20 py-10 justify-between text-[#f9f3ee]">
      <div className="flex flex-col">
        <div className="text-2xl sm:text-3xl 2xl:text-5xl font-playfair shrink-0 cursor-pointer ">
          Maison
        </div>
        <p className="pb-5 text-lg lg:pb-10">Timeless fashion. Modern you.</p>
        <div className="flex gap-5 pb-10">
          <FaInstagram size={30} />
          <FaPinterest size={30} />
          <FaYoutube size={30} />
          <FaTwitter size={30} />
        </div>
      </div>
      <div className="pb-10">
        <p className="text-xl pb-2">Quick Links</p>
        <ul className="flex flex-col gap-2">
          <li>Home</li>
          <li>Shop</li>
          <li>About</li>
          <li>Journal</li>
          <li>Contact</li>
        </ul>
      </div>
      <div className="pb-10">
        <p className="text-xl pb-2">Customer Care</p>
        <ul className="flex flex-col gap-2">
          <li>Shipping Policy</li>
          <li>Returns & Exchange</li>
          <li>FAQs</li>
          <li>Size Guide</li>
          <li>Support</li>
        </ul>
      </div>
      <div className="flex flex-col">
        <p className="text-xl">Join Our Newsletter</p>
        <p className="pb-5">Get the latest updates and exclusive offers.</p>
        <div className="flex w-full border border-gray-400 rounded-lg overflow-hidden">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 min-w-0 bg-transparent px-4 py-3 text-white outline-none placeholder:text-gray-300"
          />
          <button className="bg-white px-5 flex items-center justify-center text-black hover:bg-gray-200">
            →
          </button>
        </div>
      </div>
       </div>
    </div>
  );
};

export default Footer;
