import React from "react";

const ContactUs = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      {/* 💬 Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-600 mb-2">Get In Touch with Us!</h1>
        <p>
          Thank you for your interest in FuelRescue services. Please provide the following information
          about your business needs. You should receive a response within 48 hours.
        </p>
      </div>

      {/* 📋 Contact Form */}
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 border border-gray-300 rounded-md"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border border-gray-300 rounded-md"
        />
        <input
          type="tel"
          placeholder="Phone"
          className="w-full p-2 border border-gray-300 rounded-md"
        />
        <textarea
          placeholder="Additional Details"
          className="w-full p-2 border border-gray-300 rounded-md"
        />
        <div className="bg-gray-100 p-2 rounded-md text-center">[reCAPTCHA]</div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Submit Request
        </button>
      </form>

      {/* 🏢 Client Logos Section */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-blue-600 mb-4 text-center">Our Clients</h2>
        <div className="overflow-hidden rounded shadow border">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.BmdBXM-s2uxASzbqay6r8QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
            className="w-24 h-24 object-contain mx-auto"
            alt="Client Logos"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
