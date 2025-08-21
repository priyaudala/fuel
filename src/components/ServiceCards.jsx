


// src/components/ServiceCards.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const ServiceCards = () => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate("/tyre-check");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-8">
        Our Services
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Tyre Check */}
        <div
          onClick={handleCardClick}
          className="bg-white rounded-xl shadow p-6 text-center cursor-pointer hover:shadow-lg transition"
        >
          <div className="text-4xl mb-4">🛞</div>
          <h3 className="text-lg font-semibold text-gray-800">Tyre Check</h3>
        </div>

        {/* Car Tyre Check */}
        <div
          onClick={handleCardClick}
          className="bg-white rounded-xl shadow p-6 text-center cursor-pointer hover:shadow-lg transition"
        >
          <div className="text-4xl mb-4">🚗</div>
          <h3 className="text-lg font-semibold text-gray-800">Car Tyre Check</h3>
        </div>

        {/* Bike Tyre Check */}
        <div
          onClick={handleCardClick}
          className="bg-white rounded-xl shadow p-6 text-center cursor-pointer hover:shadow-lg transition"
        >
          <div className="text-4xl mb-4">🏍️</div>
          <h3 className="text-lg font-semibold text-gray-800">Bike Tyre Check</h3>
        </div>
      </div>
    </div>
  );
};

export default ServiceCards;


