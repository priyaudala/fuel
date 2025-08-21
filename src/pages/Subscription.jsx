
import React, { useState } from "react";

const plans = {
  car: [
    {
      name: "Car Premium",
      price: "₹9999",
      description: "24/7 Pan-India RSA coverage with towing, fuel, jumpstart & more.",
      features: ["Unlimited services", "Towing up to 250 kms", "Flat Tyre (Tube)", "Flat Tyre (Tubeless)"],
      popular: true,
    },
    {
      name: "Car Pro",
      price: "₹2749",
      description: "Mid-tier plan covering most emergency services for your car.",
      features: ["Jumpstart", "Fuel Delivery", "Towing up to 50 kms"],
    },
    {
      name: "Car Basic",
      price: "₹1699",
      description: "Affordable RSA for daily commutes and urban assistance.",
      features: ["Flat Tyre", "Fuel Delivery (10km)", "Basic Towing"],
    },
  ],
  bike: [
    {
      name: "Bike Premium",
      price: "₹6499",
      description: "24/7 RSA for all bikes & scooters across India. Roadside + garage.",
      features: ["Unlimited services", "Towing up to 100 kms", "Battery Jumpstart", "Flat Tyre"],
      popular: true,
    },
    {
      name: "Bike Pro",
      price: "₹1299",
      description: "Perfect balance of price & support for two-wheelers.",
      features: ["Fuel Delivery", "Jumpstart", "Towing up to 25 kms"],
    },
    {
      name: "Bike Basic",
      price: "₹999",
      description: "Best for small city rides, includes limited RSA support.",
      features: ["Flat Tyre Support", "Minor Mechanical Help"],
    },
  ],
};

const Subscription = () => {
  const [activeTab, setActiveTab] = useState("car");

  return (
    <div className="px-4 py-10 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">
        Choose Your Plan
      </h2>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Side Menu */}
        <div className="md:w-1/4">
          <div className="bg-gray-100 rounded-lg p-4 space-y-4 text-sm font-semibold">
            <button
              className={`block w-full text-left px-4 py-2 rounded ${
                activeTab === "car" ? "bg-white shadow text-blue-600" : "hover:bg-gray-200"
              }`}
              onClick={() => setActiveTab("car")}
            >
              Car Plans
            </button>
            <button
              className={`block w-full text-left px-4 py-2 rounded ${
                activeTab === "bike" ? "bg-white shadow text-blue-600" : "hover:bg-gray-200"
              }`}
              onClick={() => setActiveTab("bike")}
            >
              Bike Plans
            </button>
            <button
              className="block w-full text-left px-4 py-2 rounded hover:bg-gray-200"
              onClick={() => alert("Other Plans Coming Soon!")}
            >
              Other Plans
            </button>
          </div>
        </div>

        {/* Plan Cards */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans[activeTab].map((plan, index) => (
            <div
              key={index}
              className="border rounded-2xl p-6 shadow hover:shadow-lg transition duration-300 bg-white"
            >
              {plan.popular && (
                <div className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full w-fit mb-2">
                  Most Popular 🔥
                </div>
              )}
              <h3 className="text-xl font-bold mb-2 text-gray-800">{plan.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{plan.description}</p>
              <ul className="text-sm text-gray-700 mb-4 list-disc list-inside space-y-1">
                {plan.features.map((feature, i) => (
                  <li key={i}>✅ {feature}</li>
                ))}
              </ul>
              <p className="text-2xl font-bold text-blue-700 mb-4">{plan.price}</p>
              <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold">
                Get Subscribed
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Optional Comparison Table (Future) */}
      {/* {activeTab === 'car' && <ComparisonTable />} */}

      {/* Sales support section */}
      <div
        className="text-white text-center py-16 px-6 mt-20 bg-cover bg-center rounded-lg"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/free-photo/business-people-shaking-hands-together_53876-64868.jpg')",
        }}
      >
        <h2 className="text-3xl font-bold mb-2">Connect with Our Sales Support Team</h2>
        <p className="text-sm mb-4">
          For any queries, give a missed call to{" "}
          <a href="tel:8197852852" className="text-blue-300 underline font-semibold">
            8197 852 852
          </a>
        </p>
        <p className="mb-6">
          Share your mobile number, and we’ll help you pick the perfect RSA plan.
        </p>
        <div className="max-w-sm mx-auto flex bg-white rounded overflow-hidden shadow-md">
          <input
            type="text"
            placeholder="Mobile Number"
            className="flex-grow px-4 py-2 text-black outline-none"
          />
          <button className="bg-blue-600 px-5 text-white font-bold hover:bg-blue-700">
            →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Subscription;




