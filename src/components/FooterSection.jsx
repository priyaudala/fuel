
import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700 pt-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Quick Contact */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-blue-700">Quick Contact</h3>
          <p className="mb-2">Have questions? Reach out to our support team.</p>
          <p className="text-blue-600 mb-1 font-medium">📧 support@fuelrescue.in</p>
          <p className="text-blue-600 mb-4 font-medium">📞 +91-8088994444</p>
          <p className="text-sm text-gray-600">
            Eagle Innovations<br />
            Workafella, Cyber Crown, HiTech City
            7th Floor HUDA Techno Enclave Madhapur,
            Hyderabad, Telangana 500081, India
          </p>
        </div>

        {/* Company Info */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-blue-700">Company</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-blue-600">About Us</a></li>
            <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-600">Our Products</a></li>
          </ul>
        </div>

        {/* Solutions */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-blue-700">Solutions</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-blue-600">DOT (Diesel on Tap)</a></li>
            <li><a href="#" className="hover:text-blue-600">Smart Tank</a></li>
            <li><a href="#" className="hover:text-blue-600">Buddy Can</a></li>
            <li><a href="#" className="hover:text-blue-600">FB-Vault</a></li>
          </ul>
        </div>

        {/* App Downloads */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-blue-700">Download Our App</h3>
          <p className="text-gray-600 mb-4">
            Order diesel directly from your phone. Fast, safe & easy.
          </p>
          <div className="flex space-x-3">
            <img src="https://digitopoly.files.wordpress.com/2016/06/app-store-logo.png" alt="App Store" className="w-28" />
            <img src= "https://th.bing.com/th/id/OIP.-WccvY_8A_sDnwiCmIj3_QHaEH?w=317&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Play Store" className="w-20"  />
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t border-gray-300 py-4 text-sm text-gray-500 flex flex-col md:flex-row items-center justify-between px-6">
        <p>©2025 FuelRescue. All rights reserved.</p>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <FaFacebookF className="hover:text-blue-600 cursor-pointer" />
          <FaTwitter className="hover:text-blue-600 cursor-pointer" />
          <FaLinkedinIn className="hover:text-blue-600 cursor-pointer" />
          <FaInstagram className="hover:text-blue-600 cursor-pointer" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
