
import React from "react";
import FuelCardSection from "./FuelCardSection"; // ⬅️ Import here

const HeroSection = () => {
  return (
    <div className="">
      <div className="text-center px-4 py-20 bg-[url('https://images.unsplash.com/photo-1644246905181-c3753e9a82bd?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center ">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black">
          India’s Smartest Emergency Fuel & Tyre Health Platform
        </h1>
        <p className="text-xl mb-8 text-black-100">
          Revolutionising Fuel Delivery with Every Click
        </p>
        <div className="flex justify-center space-x-4">
          <button className="flex items-center border border-blue px-6 py-3 rounded text-black">
            Fuel Up Now
          </button>
          <button className="flex items-center border border-blue px-6 py-3 rounded text-black">
           Learn More
          </button>
        </div>
      </div>

      {/* ⛽ Fuel features with scroll animation */}
      <FuelCardSection />
    </div>
  );
};

export default HeroSection;
