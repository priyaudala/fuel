// src/pages/OrderFuel.jsx
import React, { useState, useEffect } from "react";

const OrderFuel = () => {
  const [fuelType, setFuelType] = useState("petrol");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("Fetching location...");

  useEffect(() => {
    // Get user's current location
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocation(`Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);
      },
      (err) => {
        setLocation("Location access denied. Please enter manually.");
      }
    );
  }, []);

  const handleOrder = () => {
    if (!quantity || isNaN(quantity)) {
      alert("Please enter a valid fuel quantity in litres.");
      return;
    }
    alert(`Fuel Type: ${fuelType}\nQuantity: ${quantity}L\nLocation: ${location}`);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-blue-50 p-4">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-6">
        <h2 className="text-2xl font-bold text-blue-700 text-center">Order Fuel</h2>

        <div>
          <label className="block text-gray-700 mb-1">Select Fuel Type</label>
          <select
            value={fuelType}
            onChange={(e) => setFuelType(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="petrol">Petrol</option>
            <option value="diesel">Diesel</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Enter Quantity (in Litres)</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
            placeholder="e.g. 5"
            min="1"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Your Location</label>
          <textarea
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <button
          onClick={handleOrder}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default OrderFuel;
