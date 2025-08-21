// import React from "react";

// const FuelInfoSection = () => {
//   return (
//     <div className="bg-white py-16 px-6">
//       <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
//         <img
//           src="https://swissfederalism.ch/wp-content/uploads/2022/06/Pumping-gas-at-gas-pump.-Closeup-of-man-pumping-gasoline-fuel-in-car-at-gas-station-Photo-by-engin-akyurt-on-Unsplash-scaled.jpg"
//           alt="Fuel Delivery"
//           className="rounded-2xl shadow-lg w-full"
//         />
//         <div>
//           <h2 className="text-3xl font-bold mb-4">
//             Car & Bike Fuel Delivery Support
//           </h2>
//           <p className="text-gray-700 leading-relaxed">
//             Emergency fuel delivery is an essential service when someone is
//             stuck on the road due to no fuel. No more worries when you get stuck
//             next time because of an empty fuel tank. We deliver 2 to 5 litres of
//             petrol or diesel of your choice at your spot. The fuel will be
//             charged at the actuals and our fuel delivery charges are additional.
//             We bring fuel in a safe jerry can from the nearest fuel station
//             available and the fuel will be directly filled into the vehicle by
//             our representative and will not be delivered in can to the customer.
//             The delivery time of the fuel varies depending on how far the
//             nearest fuel station is available.
//           </p>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 mt-16 items-start">
//         <div>
//           <h3 className="text-2xl font-bold mb-4">Important points to remember:</h3>
//           <ul className="list-disc list-inside text-gray-700 space-y-2">
//             <li>Original ID proof of the customer is mandatory</li>
//             <li>Fuel will be directly filled into the vehicle</li>
//             <li>Fuel will not be delivered in can to the customers</li>
//             <li>
//               FuelRescue is not responsible for wrong fuel filling due to wrong info
//               from customers
//             </li>
//             <li>Day & Night charges are different: Day (6AM–8PM) & Night (8PM–6AM)</li>
//             <li>
//               Spares, consumables & applicable taxes are charged extra if applicable
//             </li>
//           </ul>
//         </div>
//         <img
//           src="https://cdn.pixabay.com/photo/2015/07/28/22/10/bike-865148_640.jpg"
//           alt="Mechanic Working"
//           className="rounded-2xl shadow-lg w-full"
//         />
//       </div>
//     </div>
//   );
// };

// export default FuelInfoSection;
import React from "react";
import { motion } from "framer-motion";

const FuelInfoSection = () => {
  return (
    <div className="bg-white py-16 px-6">
      {/* Section 1 */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <motion.img
          src="https://swissfederalism.ch/wp-content/uploads/2022/06/Pumping-gas-at-gas-pump.-Closeup-of-man-pumping-gasoline-fuel-in-car-at-gas-station-Photo-by-engin-akyurt-on-Unsplash-scaled.jpg"
          alt="Fuel Delivery"
          className="rounded-2xl shadow-lg w-full"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        />
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Car & Bike Fuel Delivery Support
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Emergency fuel delivery is an essential service when someone is
            stuck on the road due to no fuel. No more worries when you get stuck
            next time because of an empty fuel tank. We deliver 2 to 5 litres of
            petrol or diesel of your choice at your spot. The fuel will be
            charged at the actuals and our fuel delivery charges are additional.
            We bring fuel in a safe jerry can from the nearest fuel station
            available and the fuel will be directly filled into the vehicle by
            our representative and will not be delivered in can to the customer.
            The delivery time of the fuel varies depending on how far the
            nearest fuel station is available.
          </p>
        </motion.div>
      </div>

      {/* Section 2 */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 mt-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-4">Important points to remember:</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Original ID proof of the customer is mandatory</li>
            <li>Fuel will be directly filled into the vehicle</li>
            <li>Fuel will not be delivered in can to the customers</li>
            <li>
              FuelRescue is not responsible for wrong fuel filling due to wrong info
              from customers
            </li>
            <li>Day & Night charges are different: Day (6AM–8PM) & Night (8PM–6AM)</li>
            <li>
              Spares, consumables & applicable taxes are charged extra if applicable
            </li>
          </ul>
        </motion.div>
        <motion.img
          src="https://cdn.pixabay.com/photo/2015/07/28/22/10/bike-865148_640.jpg"
          alt="Mechanic Working"
          className="rounded-2xl shadow-lg w-full"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        />
      </div>
    </div>
  );
};

export default FuelInfoSection;
