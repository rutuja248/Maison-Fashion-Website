import { Routes, Route } from "react-router-dom";
import "./App.css";
import About from "./components/About";
import Benefits from "./components/Benefits";
import Bestsellers from "./components/Bestsellers";
import Categories from "./components/Categories";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Shop from "./pages/Shop";
import Journal from "./pages/Journal";
import Footer from "./components/Footer";



function App() {
  return (
    <Routes>
      <Route path="/shop" element={<Shop />} />
      <Route path="/" element={<Home />} />
      <Route path="/journal" element={<Journal />} />
    </Routes>
  );
}

function Home() {
  return (
    <>
     <Navbar />
      {/* shared background  */}
      <section
        className="relative bg-none md:bg-cover md:bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero1.png')" }}
      >
        <Hero />
      </section>
      <Benefits />
      <Categories />
      <About />
      <Bestsellers />
      <Footer/>
      
    </>
  );
}

export default App;
