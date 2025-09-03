"use client";
import React from "react";

const ExpertsTab = () => {
  const experts = [
    { name: "Soil Scientists", available: 12, icon: "🔬" },
    { name: "Crop Specialists", available: 18, icon: "🌾" },
    { name: "Pest Control Experts", available: 8, icon: "🛡️" },
    { name: "Organic Farmers", available: 15, icon: "🌿" },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Connect with Experts</h2>
        <p className="text-gray-600 mb-8">
          Book consultations with agricultural experts and get personalized advice
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {experts.map((expert, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
          >
            <div className="text-center">
              <div className="text-4xl mb-4">{expert.icon}</div>
              <h3 className="font-semibold text-lg text-gray-800 mb-2">{expert.name}</h3>
              <p className="text-green-600 font-medium mb-4">{expert.available} available</p>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium">
                Book Consultation
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Form */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Book Your Consultation</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Your Name</label>
              <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:border-green-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
              <input type="tel" className="w-full p-3 border border-gray-300 rounded-lg focus:border-green-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Farm Size (acres)</label>
              <input type="number" className="w-full p-3 border border-gray-300 rounded-lg focus:border-green-500 focus:outline-none" />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Consultation Type</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:border-green-500 focus:outline-none">
                <option>Crop Selection</option>
                <option>Soil Testing</option>
                <option>Pest Problems</option>
                <option>Yield Improvement</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Preferred Date</label>
              <input type="date" className="w-full p-3 border border-gray-300 rounded-lg focus:border-green-500 focus:outline-none" />
            </div>
            <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertsTab;
