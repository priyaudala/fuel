
// import React from "react";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         {/* Logo */}
//         <Link to="/" className="text-3xl font-extrabold text-blue-700 tracking-wide">
//           FuelRescue
//         </Link>

//         {/* Nav Links */}
//         <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
//           <li><Link className="hover:text-blue-600 transition" to="/">Home</Link></li>
//           <li><Link className="hover:text-blue-600 transition" to="/services">Services</Link></li>
//           <li><Link className="hover:text-blue-600 transition" to="/products">Products</Link></li>
//           <li><Link className="hover:text-blue-600 transition" to="/company">Company</Link></li>
//           <li><Link className="hover:text-blue-600 transition" to="/subscription">Subscription</Link></li>
//           <li><Link className="hover:text-blue-600 transition" to="/contact-us">Contact Us</Link></li>
//         </ul>

//         {/* Call to Action Button */}
//         <Link to="/order">
//           <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
//             Order Fuel
//           </button>
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold text-blue-700 tracking-wide">
          FuelRescue
        </Link>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 text-2xl focus:outline-none"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <li><Link className="hover:text-blue-600 transition" to="/">Home</Link></li>
          <li><Link className="hover:text-blue-600 transition" to="/services">Services</Link></li>
          <li><Link className="hover:text-blue-600 transition" to="/products">Products</Link></li>
          <li><Link className="hover:text-blue-600 transition" to="/company">Company</Link></li>
          <li><Link className="hover:text-blue-600 transition" to="/subscription">Subscription</Link></li>
          <li><Link className="hover:text-blue-600 transition" to="/contact-us">Contact Us</Link></li>
        </ul>

        {/* Call to Action Button (Desktop only) */}
        <div className="hidden md:block">
          <Link to="/order">
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Order Fuel
            </button>
          </Link>
        </div>
      </div>

      {/* Mobile Nav Links */}
      {isOpen && (
        <div className="md:hidden px-6 pb-4 bg-white shadow-sm">
          <ul className="space-y-4 text-gray-700 font-medium">
            <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/services" onClick={() => setIsOpen(false)}>Services</Link></li>
            <li><Link to="/products" onClick={() => setIsOpen(false)}>Products</Link></li>
            <li><Link to="/company" onClick={() => setIsOpen(false)}>Company</Link></li>
            <li><Link to="/subscription" onClick={() => setIsOpen(false)}>Subscription</Link></li>
            <li><Link to="/contact-us" onClick={() => setIsOpen(false)}>Contact Us</Link></li>
            <li>
              <Link to="/order" onClick={() => setIsOpen(false)}>
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                  Order Fuel
                </button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
