

import React from "react";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Emergency Fuel Delivery",
    desc: "Get petrol or diesel wherever you are, instantly.",
    img: "https://cdn-icons-png.flaticon.com/512/2942/2942189.png",
  },
  {
    title: "24x7 Tyre Health Check",
    desc: "Instant help with puncture, wear & tear check.",
    img: "https://cdn-icons-png.flaticon.com/512/2329/2329180.png",
  },
  {
    title: "Fuel Quantity Selection",
    desc: "Choose your fuel type and quantity on the go.",
    img: "https://cdn-icons-png.flaticon.com/512/2330/2330031.png",
  },
];

const FuelCardSection = () => {
  return (
    <div className="py-16 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-10">Smart Fuel Features</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl transition"
          >
            <img src={card.img} alt={card.title} className="w-20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
            <p className="text-gray-600 text-sm">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FuelCardSection;
