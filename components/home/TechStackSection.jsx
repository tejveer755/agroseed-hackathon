import React from 'react';
import { Smartphone, Globe, Users } from 'lucide-react';

const TechStackSection = () => {
  return (
         <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Powered by Advanced Technology
          </h2>
          <p className="text-xl text-gray-600">
            AI-driven solutions for modern farming challenges
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center border border-gray-100">
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Smartphone className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              AI Crop Recommendations
            </h3>
            <p className="text-gray-600 mb-6">
              Machine learning algorithms analyze soil, climate, and market data
              to suggest the best crops for your farm
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                TensorFlow
              </span>
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                Scikit-learn
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center border border-gray-100">
            <div className="bg-gradient-to-r from-blue-100 to-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Globe className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Real-time Data Integration
            </h3>
            <p className="text-gray-600 mb-6">
              Live weather, soil moisture, and market price data to help you
              make informed decisions
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                Weather API
              </span>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                IoT Sensors
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center border border-gray-100">
            <div className="bg-gradient-to-r from-green-100 to-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Community Network
            </h3>
            <p className="text-gray-600 mb-6">
              Connect with local farmers, experts, and agricultural
              professionals in your region
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                Expert Network
              </span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                Peer Support
              </span>
            </div>
          </div>
        </div>
      </div>
  );
};

export default TechStackSection;