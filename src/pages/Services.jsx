
// import React from "react";
// import { useNavigate } from "react-router-dom";

// const allServices = [
//   { name: "Fuel Delivery", path: "/order-fuel", icon: "⛽" },
//   { name: "Tyre Check", path: "/tyre-check", icon: "🛞" },
//   { name: "Battery Jumpstart", path: "/battery", icon: "🔋" },
//   { name: "Towing", path: "/towing", icon: "🚚" },
//   { name: "Flat-Tyre", path: "/flat-tyre", icon: "🛞" },
//   { name: "Starting Problem", path: "/starting", icon: "🚗" },
//   { name: "Key Unlock", path: "/unlock", icon: "🔑" },
//   { name: "Fitment Service", path: "/fitment", icon: "🔧" },
//   { name: "Dashcam Installation", path: "/dashcam", icon: "📹" },
//   { name: "Multimedia System", path: "/multimedia", icon: "💻" },
//   { name: "Car Inspection", path: "/inspection", icon: "📋" },
//   { name: "Bike Express", path: "/bike", icon: "🛵" },
//   { name: "Car Tyre Check", path: "/car-tyre", icon: "🚘" },
//   { name: "Bike Tyre Check", path: "/bike-tyre", icon: "🏍️" },
// ];

// const Services = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="p-6">
//       <h2 className="text-3xl font-bold text-center mb-6">Our Services</h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
//         {allServices.map((service) => (
//           <div
//             key={service.name}
//             onClick={() => navigate(service.path)}
//             className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform cursor-pointer text-center"
//           >
//             <div className="text-4xl mb-2">{service.icon}</div>
//             <h3 className="text-lg font-semibold">{service.name}</h3>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Services;

import React from "react";
import { useNavigate } from "react-router-dom";

const allServices = [
  { name: "Fuel Delivery", path: "/order-fuel", icon: "⛽" },
  { name: "Tyre Check", path: "/tyre-check", icon: "🛞" },
  { name: "Battery Jumpstart", path: "/battery", icon: "🔋" },
  { name: "Towing", path: "/towing", icon: "🚚" },
  { name: "Flat-Tyre", path: "/flat-tyre", icon: "🛞" },
  { name: "Starting Problem", path: "/starting", icon: "🚗" },
  { name: "Key Unlock", path: "/unlock", icon: "🔑" },
  { name: "Fitment Service", path: "/fitment", icon: "🔧" },
  { name: "Dashcam Installation", path: "/dashcam", icon: "📹" },
  { name: "Multimedia System", path: "/multimedia", icon: "💻" },
  { name: "Car Inspection", path: "/inspection", icon: "📋" },
  { name: "Bike Express", path: "/bike", icon: "🛵" },
  { name: "Car Tyre Check", path: "/tyre-check", icon: "🚘" },
  { name: "Bike Tyre Check", path: "/tyre-check", icon: "🏍️" },
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center mb-6">Our Services</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
        {allServices.map((service) => (
          <div
            key={service.name}
            onClick={() => navigate(service.path)}
            className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform cursor-pointer text-center"
          >
            <div className="text-4xl mb-2">{service.icon}</div>
            <h3 className="text-lg font-semibold">{service.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
