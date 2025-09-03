import React, { useState, useEffect } from 'react';
import { ChevronDown, Lightbulb, MessageCircle, Send, Globe, Calendar, Clock, Droplets, Thermometer, Bug, Sprout } from 'lucide-react';
import { data } from '@/data/growingGuideMockData';

// Mock Growing Guide Data - would normally be imported from @/data/growingGuideMockData.json
const growingGuideMockData = data
// CropSelector Component
const CropSelector = ({ crops, selectedCrop, onCropSelect, language }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        {language === 'en' ? 'Select Crop' : 'फसल चुनें'}
      </h2>
      
      {/* Dropdown Selector */}
      <div className="relative mb-6">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full md:w-64 bg-white border border-gray-300 rounded-lg px-4 py-3 text-left focus:ring-2 focus:ring-green-500 focus:border-transparent flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{selectedCrop?.icon || '🌾'}</span>
            <span className="font-medium text-gray-800">
              {selectedCrop ? selectedCrop.cropName[language] : (language === 'en' ? 'Choose a crop...' : 'फसल चुनें...')}
            </span>
          </div>
          <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-w-64">
            {crops.map(crop => (
              <button
                key={crop.id}
                onClick={() => {
                  onCropSelect(crop);
                  setIsOpen(false);
                }}
                className="w-full px-4 py-3 text-left hover:bg-green-50 flex items-center gap-3 border-b border-gray-100 last:border-b-0"
              >
                <span className="text-2xl">{crop.icon}</span>
                <div>
                  <div className="font-medium text-gray-800">{crop.cropName[language]}</div>
                  <div className="text-sm text-gray-500">
                    {crop.duration[language]} • {crop.difficulty[language]}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      
      
    </div>
  );
};

// StepCard Component
const StepCard = ({ step, language, totalSteps }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-4">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-lg">
            {step.stepNumber}
          </div>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">{step.icon}</span>
            <h3 className="text-lg font-semibold text-gray-800">
              {step.title[language]}
            </h3>
          </div>
          
          <p className="text-gray-600 mb-4 leading-relaxed">
            {step.description[language]}
          </p>
          
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{step.duration[language]}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <Calendar className="w-4 h-4" />
              <span>{step.season[language]}</span>
            </div>
          </div>
        </div>
        
        {/* Progress indicator */}
        <div className="flex-shrink-0 text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
          {step.stepNumber}/{totalSteps}
        </div>
      </div>
    </div>
  );
};

// TipsSection Component
const TipsSection = ({ tips, language }) => {
  if (!tips || tips.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <Lightbulb className="w-6 h-6 text-yellow-600" />
        <h2 className="text-xl font-semibold text-gray-800">
          {language === 'en' ? 'Expert Tips' : 'विशेषज्ञ सुझाव'}
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((tip, index) => (
          <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-yellow-200">
            <div className="flex items-start gap-3">
              <span className="text-xl">{tip.icon}</span>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">
                  {tip.category[language]}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {tip.tip[language]}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// AiQuestionBox Component
const AiQuestionBox = ({ language }) => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const mockAiResponses = {
    en: [
      "Based on your location and soil type, I recommend checking the soil pH first. Rice grows best in slightly acidic soil with pH 5.5-6.5.",
      "For pest control, consider integrated pest management. Use neem oil spray in early morning or evening for best results.",
      "Water management is crucial for rice. Maintain 2-3 cm water level during vegetative growth and 5-7 cm during reproductive stage.",
      "For better yield, apply nitrogen in three splits: 50% at transplanting, 25% at tillering, and 25% at panicle initiation."
    ],
    hi: [
      "आपके स्थान और मिट्टी के प्रकार के आधार पर, मैं पहले मिट्टी का pH चेक करने की सलाह देता हूं। चावल थोड़ी अम्लीय मिट्टी में सबसे अच्छा उगता है।",
      "कीट नियंत्रण के लिए, समेकित कीट प्रबंधन पर विचार करें। सबसे अच्छे परिणाम के लिए सुबह या शाम के समय नीम तेल का छिड़काव करें।",
      "चावल के लिए जल प्रबंधन महत्वपूर्ण है। वनस्पति विकास के दौरान 2-3 सेमी और प्रजनन चरण के दौरान 5-7 सेमी पानी का स्तर बनाए रखें।",
      "बेहतर उत्पादन के लिए नाइट्रोजन को तीन भागों में दें: 50% रोपाई के समय, 25% कल्ले फूटते समय, और 25% बाली निकलते समय।"
    ]
  };

  const handleSubmit = () => {
    if (!question.trim()) return;
    
    setIsLoading(true);
    
    // Simulate AI response delay
    setTimeout(() => {
      const responses = mockAiResponses[language];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setResponse(randomResponse);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <MessageCircle className="w-6 h-6 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-800">
          {language === 'en' ? 'Ask AI Assistant' : 'AI सहायक से पूछें'}
        </h2>
      </div>
      
      <div className="space-y-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={language === 'en' ? 'Ask about growing tips, pest control, fertilizers...' : 'उगाने की तकनीक, कीट नियंत्रण, उर्वरक के बारे में पूछें...'}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
          />
          <button
            onClick={handleSubmit}
            disabled={!question.trim() || isLoading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            {language === 'en' ? 'Ask' : 'पूछें'}
          </button>
        </div>
        
        {(response || isLoading) && (
          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                {isLoading ? (
                  <div className="flex items-center gap-2 text-gray-500">
                    <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                    {language === 'en' ? 'AI is thinking...' : 'AI सोच रहा है...'}
                  </div>
                ) : (
                  <p className="text-gray-700 leading-relaxed">{response}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Main GuidesTab Component
const GuidesTab = () => {
  const [language, setLanguage] = useState('en');
  const [selectedCrop, setSelectedCrop] = useState(null);

  // Set default crop on component mount
  useEffect(() => {
    if (growingGuideMockData.length > 0 && !selectedCrop) {
      setSelectedCrop(growingGuideMockData[0]);
    }
  }, [selectedCrop]);

  const handleCropSelect = (crop) => {
    setSelectedCrop(crop);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {language === 'en' ? 'Growing Guide' : 'खेती गाइड'}
            </h1>
            <p className="text-gray-600">
              {language === 'en' 
                ? 'Step-by-step farming guidance for better crops'
                : 'बेहतर फसल के लिए चरणबद्ध खेती मार्गदर्शन'
              }
            </p>
          </div>
          
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Globe className="w-4 h-4" />
            {language === 'en' ? 'हिंदी' : 'English'}
          </button>
        </div>

        {/* Crop Selector */}
        <CropSelector 
          crops={growingGuideMockData}
          selectedCrop={selectedCrop}
          onCropSelect={handleCropSelect}
          language={language}
        />

        {/* Selected Crop Info */}
        {selectedCrop && (
          <>
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-6 mb-8">
              <div className="flex items-center gap-4">
                <span className="text-4xl">{selectedCrop.icon}</span>
                <div>
                  <h2 className="text-2xl font-bold mb-2">
                    {selectedCrop.cropName[language]}
                  </h2>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{selectedCrop.duration[language]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sprout className="w-4 h-4" />
                      <span>{language === 'en' ? 'Difficulty:' : 'कठिनाई:'} {selectedCrop.difficulty[language]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{selectedCrop.steps.length} {language === 'en' ? 'Steps' : 'चरण'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Growing Steps */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {language === 'en' ? 'Growing Steps' : 'उगाने के चरण'}
              </h2>
              
              <div className="space-y-4">
                {selectedCrop.steps.map((step) => (
                  <StepCard 
                    key={step.stepNumber}
                    step={step}
                    language={language}
                    totalSteps={selectedCrop.steps.length}
                  />
                ))}
              </div>
            </div>

            {/* Tips Section */}
            <TipsSection 
              tips={selectedCrop.tips}
              language={language}
            />

            {/* AI Question Box */}
            <AiQuestionBox language={language} />
          </>
        )}

        {/* No Crop Selected */}
        {!selectedCrop && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">
              {language === 'en' ? 'Select a crop to get started' : 'शुरू करने के लिए एक फसल चुनें'}
            </h3>
            <p className="text-gray-500">
              {language === 'en' 
                ? 'Choose from the dropdown or cards above to see detailed growing guide'
                : 'विस्तृत खेती गाइड देखने के लिए ऊपर ड्रॉपडाउन या कार्ड से चुनें'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuidesTab;