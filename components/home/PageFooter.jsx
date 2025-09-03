import React from 'react';
import { Leaf } from 'lucide-react';

const PageFooter = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Leaf className="w-8 h-8 text-green-400" />
                <span className="text-2xl font-bold">KrishiMitra</span>
              </div>
              <p className="text-gray-400">
                Empowering farmers with technology and knowledge for sustainable
                agriculture
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Crop Search</li>
                <li>Nursery Finder</li>
                <li>Growing Guides</li>
                <li>Expert Connect</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Emergency Helpline</li>
                <li>Community Forum</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Careers</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 KrishiMitra. Empowering farmers, enriching lives.</p>
          </div>
        </div>
      </footer>
  );
};

export default PageFooter;