// src/pages/Products.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const services = [
  {
    id: "ev",
    title: "EV Charging",
    desc: "Get fast and reliable EV charging at your location.",
    img: "https://cdn-icons-png.flaticon.com/512/3271/3271324.png",
  },
  {
    id: "biofuel",
    title: "Biofuel Delivery",
    desc: "Eco-friendly biofuel delivered for your vehicle or machinery.",
    img: "https://cdn-icons-png.flaticon.com/512/2622/2622898.png",
  },
  {
    id: "coolant",
    title: "Coolant Refill",
    desc: "Refill your engine coolant anywhere, anytime.",
    img: "https://cdn-icons-png.flaticon.com/512/10426/10426309.png",
  },
];

const Products = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("Fetching location...");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocation(`Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);
      },
      () => {
        setLocation("Location access denied. Please enter manually.");
      }
    );
  }, []);

  const handleOrder = () => {
    if (!quantity || isNaN(quantity)) {
      alert("Please enter a valid quantity.");
      return;
    }

    alert(`Service: ${selectedService?.title}\nQuantity: ${quantity}\nLocation: ${location}`);
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-10">Select a Service</h2>

      {!selectedService ? (
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: i * 0.2 }}
              onClick={() => setSelectedService(service)}
              className="cursor-pointer bg-white p-6 rounded-xl shadow hover:shadow-2xl transition"
            >
              <img src={service.img} alt={service.title} className="w-20 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-center">{service.title}</h3>
              <p className="text-sm text-gray-600 text-center mt-2">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white max-w-md mx-auto p-6 rounded-xl shadow-lg space-y-6"
        >
          <h3 className="text-2xl font-bold text-blue-700 text-center">{selectedService.title} Order</h3>

          <div>
            <label className="block mb-1 text-gray-700">
              {selectedService.id === "ev" ? "Battery %" : "Quantity (Litres or ml)"}
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder={selectedService.id === "ev" ? "e.g. 80%" : "e.g. 5"}
              min="1"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700">Your Location</label>
            <textarea
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          <div className="flex justify-between gap-4">
            <button
              onClick={() => setSelectedService(null)}
              className="w-1/2 bg-gray-300 py-2 rounded hover:bg-gray-400 transition"
            >
              Back
            </button>
            <button
              onClick={handleOrder}
              className="w-1/2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Place Order
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Products;

