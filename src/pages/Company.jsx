import React from "react";

const Company = () => {
  return (
    <div className="bg-white text-gray-800 min-h-screen px-4 py-10">
      <div className="max-w-6xl mx-auto space-y-16">

        {/* About Section */}
        <section>
          <h2 className="text-3xl font-bold text-blue-700 mb-4">About FuelRescue</h2>
          <p className="text-gray-600 leading-relaxed">
            FuelRescue is India’s smartest emergency fuel and tyre health platform.
            We help stranded drivers get back on the road quickly and safely with on-demand fuel delivery and tyre care.
            Our mission is to bring safety, convenience, and speed to roadside emergencies.
          </p>
        </section>

        {/* Our Team */}
        <section>
          <h2 className="text-3xl font-bold text-blue-700 mb-4">Meet Our Team</h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {["Priya", "Ravi", "Ayesha"].map((member, i) => (
              <div key={i} className="bg-blue-50 p-4 rounded-xl text-center shadow">
                <div className="w-20 h-20 mx-auto bg-blue-200 rounded-full mb-2" />
                <h4 className="text-lg font-semibold">{member}</h4>
                <p className="text-sm text-gray-500">Team Member</p>
              </div>
            ))}
          </div>
        </section>

        {/* Careers Section */}
        <section>
          <h2 className="text-3xl font-bold text-blue-700 mb-4">Careers</h2>
          <p className="text-gray-600 mb-4">
            Want to help us revolutionize roadside emergency services? Join our team!
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Mobile App Developer (React Native)</li>
            <li>Backend Developer (Node.js/Firebase)</li>
            <li>Operations Executive (Pan India)</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default Company;
