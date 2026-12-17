import React, { useState, useEffect, useRef } from "react";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ onSearch }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const desktopInputRef = useRef(null);
  const mobileInputRef = useRef(null);

  const navItems = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "Shop", path: "/shop" },
    { id: 3, name: "Journal", path: "/journal" },
  ];

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const clickedDesktopSearch = searchRef.current?.contains(event.target);

      const clickedMobileSearch = mobileSearchRef.current?.contains(
        event.target,
      );

      if (!clickedDesktopSearch && !clickedMobileSearch) {
        setIsSearchOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Focus the correct input when search opens
  useEffect(() => {
    if (isSearchOpen) {
      if (window.matchMedia("(min-width: 768px)").matches) {
        desktopInputRef.current?.focus();
      } else {
        mobileInputRef.current?.focus();
      }
    }
  }, [isSearchOpen]);

  // Handle search submission
  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    onSearch?.(query);

    setIsSearchOpen(false);
    setIsOpen(false);
  };

  // Toggle search
  const toggleSearch = () => {
    setIsSearchOpen((prev) => !prev);
    setIsOpen(false);
  };
  const navigate = useNavigate();
  return (
    <nav className="w-full px-4 sm:px-8 md:px-10 lg:px-16 py-5 md:py-6 flex justify-between items-center font-light sticky top-0 z-50 bg-[#f5f0ea]">
      {/* Logo */}
      <button
        onClick={() => navigate("/")}
        className="text-2xl sm:text-3xl 2xl:text-5xl font-playfair shrink-0 cursor-pointer"
      >
        Maison
      </button>

      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-5 lg:gap-8 xl:gap-10 text-sm 2xl:text-xl">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.path}
            className="hover:underline underline-offset-4 whitespace-nowrap"
          >
            {item.name}
          </a>
        ))}
      </div>

      {/* Right Side Icons */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Search Container */}
        <div ref={searchRef} className="relative flex items-center">
          {/* Desktop Search Input */}
          <form
            onSubmit={handleSearch}
            className={`hidden md:block overflow-hidden transition-all duration-300 ease-in-out ${
              isSearchOpen
                ? "w-45 lg:w-55 xl:w-[60 opacity-100 mr-3"
                : "w-0 opacity-0 mr-0"
            }`}
          >
            <div className="flex items-center gap-2 border-b border-[#A18B78] py-2">
              <Search size={18} className="shrink-0 text-[#786454]" />

              <input
                ref={desktopInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full min-w-0 bg-transparent outline-none text-sm placeholder:text-[#A18B78] text-[#201D1B]"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={15} className="text-[#786454]" />
                </button>
              )}
            </div>
          </form>

          {/* Search Toggle */}
          <button
            type="button"
            onClick={toggleSearch}
            aria-label={isSearchOpen ? "Close search" : "Open search"}
            aria-expanded={isSearchOpen}
            className="cursor-pointer"
          >
            {isSearchOpen ? (
              <X size={20} className="2xl:h-6 2xl:w-6" />
            ) : (
              <Search size={20} className="2xl:h-6 2xl:w-6" />
            )}
          </button>
        </div>

        {/* Wishlist */}
        <button aria-label="Wishlist">
          <Heart size={20} className="cursor-pointer 2xl:h-6 2xl:w-6" />
        </button>

        {/* Shopping Bag */}
        <button aria-label="Shopping bag">
          <ShoppingBag size={20} className="cursor-pointer 2xl:h-6 2xl:w-6" />
        </button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setIsSearchOpen(false);
          }}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Search Dropdown - Direct Child of Navbar */}
      <div
        ref={mobileSearchRef}
        className={`md:hidden absolute top-full left-0 w-full px-4 sm:px-8 py-4 bg-[#F5F0EA] shadow-md z-50 transition-all duration-300 ease-in-out ${
          isSearchOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-2 pointer-events-none"
        }`}
      >
        <form onSubmit={handleSearch}>
          <div className="flex items-center gap-3 border-b border-[#A18B78] py-3">
            <Search size={19} className="shrink-0 text-[#786454]" />

            <input
              ref={mobileInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full min-w-0 bg-transparent outline-none text-sm text-[#201D1B] placeholder:text-[#A18B78]"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <X size={16} className="text-[#786454]" />
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`absolute top-full left-0 w-full bg-[#F5F0EA] shadow-md z-40 md:hidden transition-all duration-300 opacity-100 visible translate-y-0`}
      >
        {isOpen && (
          <div className="flex flex-col items-center gap-6 py-8 text-sm">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className="hover:underline underline-offset-4"
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
