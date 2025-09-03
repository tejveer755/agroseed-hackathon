import React from 'react';

const LanguageSupportSection = () => {
  return (
    <div className="container mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">
              Available in Your Language
            </h2>
            <p className="text-orange-100 mb-8">
              KrishiMitra supports multiple Indian languages for better
              accessibility
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "हिंदी",
                "ਪੰਜਾਬੀ",
                "বাংলা",
                "தமிழ்",
                "తెలుగు",
                "मराठी",
                "ગુજરાતી",
                "ಕನ್ನಡ",
                "മലയാളം",
                "English",
              ].map((lang) => (
                <span
                  key={lang}
                  className="bg-white/20 backdrop-blur px-4 py-2 rounded-full font-medium"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
  );
};

export default LanguageSupportSection;