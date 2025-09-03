import React, { useState, useEffect } from 'react';
import { ChevronDown, Lightbulb, MessageCircle, Send, Globe, Calendar, Clock, Droplets, Thermometer, Bug, Sprout, MapPin, Phone, Camera, Calculator, TrendingUp, AlertTriangle, CheckCircle, Play, Pause, RotateCcw, Star, DollarSign, Users, Cloud, Sun, CloudRain, Wind } from 'lucide-react';
import { data } from '@/data/growingGuideMockData';

// Enhanced Mock Data with more comprehensive information
const enhancedCropData = data

// Weather Component
const WeatherWidget = ({ language }) => {
  const [weather, setWeather] = useState({
    temperature: 28,
    humidity: 65,
    rainfall: 2.5,
    windSpeed: 12,
    condition: 'Partly Cloudy'
  });

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">
          {language === 'en' ? 'Today\'s Weather' : 'आज का मौसम'}
        </h3>
        <MapPin className="w-5 h-5" />
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex items-center gap-2">
          <Thermometer className="w-5 h-5" />
          <div>
            <div className="text-2xl font-bold">{weather.temperature}°C</div>
            <div className="text-sm opacity-80">Temperature</div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Droplets className="w-5 h-5" />
          <div>
            <div className="text-2xl font-bold">{weather.humidity}%</div>
            <div className="text-sm opacity-80">Humidity</div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <CloudRain className="w-5 h-5" />
          <div>
            <div className="text-2xl font-bold">{weather.rainfall}mm</div>
            <div className="text-sm opacity-80">Rainfall</div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Wind className="w-5 h-5" />
          <div>
            <div className="text-2xl font-bold">{weather.windSpeed}km/h</div>
            <div className="text-sm opacity-80">Wind</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Profit Calculator Component
const ProfitCalculator = ({ selectedCrop, language }) => {
  const [area, setArea] = useState(1);
  const [showCalculation, setShowCalculation] = useState(false);

  if (!selectedCrop) return null;

  const calculateProfit = () => {
    const investment = parseFloat(selectedCrop.investmentRequired.en.replace(/[₹,]/g, '').split('-')[0]) * area;
    const yield_ = parseFloat(selectedCrop.expectedYield.en.split('-')[0]) * area;
    const price = parseFloat(selectedCrop.marketPrice.en.replace(/[₹,]/g, '').split('-')[0]);
    const revenue = (yield_ * price) / 100; // Convert quintal to tons
    const profit = revenue - investment;
    const profitPercentage = ((profit / investment) * 100).toFixed(1);

    return {
      investment: investment.toLocaleString('en-IN'),
      revenue: revenue.toLocaleString('en-IN'),
      profit: profit.toLocaleString('en-IN'),
      profitPercentage
    };
  };

  const calculation = calculateProfit();

  return (
    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <Calculator className="w-6 h-6 text-green-600" />
        <h3 className="text-xl font-semibold text-gray-800">
          {language === 'en' ? 'Profit Calculator' : 'लाभ कैलकुलेटर'}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {language === 'en' ? 'Farm Area (Hectares)' : 'खेत का क्षेत्रफल (हेक्टेयर)'}
          </label>
          <input
            type="number"
            value={area}
            onChange={(e) => setArea(parseFloat(e.target.value) || 0)}
            min="0.1"
            step="0.1"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
          />
        </div>

        <button
          onClick={() => setShowCalculation(true)}
          className="flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors h-fit self-end"
        >
          <TrendingUp className="w-5 h-5" />
          {language === 'en' ? 'Calculate Profit' : 'लाभ की गणना करें'}
        </button>
      </div>

      {showCalculation && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-red-600">₹{calculation.investment}</div>
            <div className="text-sm text-gray-600">{language === 'en' ? 'Investment' : 'निवेश'}</div>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-blue-600">₹{calculation.revenue}</div>
            <div className="text-sm text-gray-600">{language === 'en' ? 'Revenue' : 'आय'}</div>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-green-600">₹{calculation.profit}</div>
            <div className="text-sm text-gray-600">{language === 'en' ? 'Profit' : 'लाभ'}</div>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="text-2xl font-bold text-purple-600">{calculation.profitPercentage}%</div>
            <div className="text-sm text-gray-600">{language === 'en' ? 'Profit %' : 'लाभ %'}</div>
          </div>
        </div>
      )}
    </div>
  );
};

// Disease Identification Component
const DiseaseIdentification = ({ language }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [diagnosisResult, setDiagnosisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const mockDiagnosis = {
    disease: { en: 'Leaf Blight', hi: 'पत्ती झुलसा रोग' },
    confidence: 85,
    symptoms: { en: 'Brown spots with yellow halos on leaves', hi: 'पत्तियों पर पीले घेरे के साथ भूरे धब्बे' },
    treatment: { en: 'Spray Copper Oxychloride 3g/L every 7 days', hi: 'कॉपर ऑक्सीक्लोराइड 3 ग्राम/लीटर का 7 दिन के अंतराल पर छिड़काव करें' },
    prevention: { en: 'Ensure proper drainage and avoid overhead watering', hi: 'उचित जल निकासी सुनिश्चित करें और ऊपर से पानी देने से बचें' }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      setIsAnalyzing(true);
      
      // Simulate AI analysis
      setTimeout(() => {
        setDiagnosisResult(mockDiagnosis);
        setIsAnalyzing(false);
      }, 3000);
    }
  };

  return (
    <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <Camera className="w-6 h-6 text-red-600" />
        <h3 className="text-xl font-semibold text-gray-800">
          {language === 'en' ? 'Disease Identification' : 'रोग पहचान'}
        </h3>
      </div>

      <div className="space-y-4">
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="disease-image"
          />
          <label
            htmlFor="disease-image"
            className="flex items-center justify-center gap-3 w-full p-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-red-400 transition-colors"
          >
            <Camera className="w-8 h-8 text-gray-400" />
            <div className="text-center">
              <div className="font-medium text-gray-700">
                {language === 'en' ? 'Upload Plant Photo' : 'पौधे की फोटो अपलोड करें'}
              </div>
              <div className="text-sm text-gray-500">
                {language === 'en' ? 'Click to take or select image' : 'इमेज लेने या चुनने के लिए क्लिक करें'}
              </div>
            </div>
          </label>
        </div>

        {selectedImage && (
          <div className="flex gap-4">
            <img
              src={selectedImage}
              alt="Selected plant"
              className="w-32 h-32 object-cover rounded-lg border"
            />
            
            <div className="flex-1">
              {isAnalyzing ? (
                <div className="flex items-center gap-3 text-gray-600">
                  <div className="animate-spin w-6 h-6 border-2 border-red-600 border-t-transparent rounded-full"></div>
                  <span>{language === 'en' ? 'Analyzing image...' : 'इमेज का विश्लेषण हो रहा है...'}</span>
                </div>
              ) : diagnosisResult && (
                <div className="bg-white p-4 rounded-lg border border-red-200">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-red-800">{diagnosisResult.disease[language]}</h4>
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm">
                      {diagnosisResult.confidence}% {language === 'en' ? 'confidence' : 'विश्वसनीयता'}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>{language === 'en' ? 'Symptoms:' : 'लक्षण:'}</strong>
                      <p className="text-gray-600">{diagnosisResult.symptoms[language]}</p>
                    </div>
                    <div>
                      <strong>{language === 'en' ? 'Treatment:' : 'उपचार:'}</strong>
                      <p className="text-gray-600">{diagnosisResult.treatment[language]}</p>
                    </div>
                    <div>
                      <strong>{language === 'en' ? 'Prevention:' : 'रोकथाम:'}</strong>
                      <p className="text-gray-600">{diagnosisResult.prevention[language]}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// // Task Timer Component
// const TaskTimer = ({ language }) => {
//   const [timeLeft, setTimeLeft] = useState(0);
//   const [isRunning, setIsRunning] = useState(false);
//   const [currentTask, setCurrentTask] = useState('');

//   const commonTasks = {
//     en: [
//       'Watering crops',
//       'Applying fertilizer',
//       'Weeding',
//       'Pest control spray',
//       'Harvesting',
//       'Field inspection'
//     ],
//     hi: [
//       'फसल सिंचाई',
//       'खाद डालना',
//       'खरपतवार निकालना',
//       'कीटनाशक छिड़काव',
//       'कटाई',
//       'खेत निरीक्षण'
//     ]
//   };

//   useEffect(() => {
//     let interval;
//     if (isRunning && timeLeft > 0) {
//       interval = setInterval(() => {
//         setTimeLeft(time => time - 1);
//       }, 1000);
//     } else if (timeLeft === 0 && isRunning) {
//       setIsRunning(false);
//       alert(language === 'en' ? 'Task completed!' : 'कार्य पूरा हुआ!');
//     }
//     return () => clearInterval(interval);
//   }, [isRunning, timeLeft, language]);

//   const formatTime = (seconds) => {
//     const minutes = Math.floor(seconds / 60);
//     const remainingSeconds = seconds % 60;
//     return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
//   };

//   const startTimer = (minutes) => {
//     setTimeLeft(minutes * 60);
//     setIsRunning(true);
//   };

//   return (
//     <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 mb-6">
//       <div className="flex items-center gap-3 mb-4">
//         <Clock className="w-6 h-6 text-purple-600" />
//         <h3 className="text-xl font-semibold text-gray-800">
//           {language === 'en' ? 'Task Timer' : 'कार्य टाइमर'}
//         </h3>
//       </div>

//       <div className="space-y-4">
//         <div>
//           <select
//             value={currentTask}
//             onChange={(e) => setCurrentTask(e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
//           >
//             <option value="">
//               {language === 'en' ? 'Select a task...' : 'कार्य चुनें...'}
//             </option>
//             {commonTasks[language].map((task, index) => (
//               <option key={index} value={task}>{task}</option>
//             ))}
//           </select>
//         </div>

//         <div className="flex items-center justify-center">
//           <div className="text-6xl font-mono font-bold text-purple-600">
//             {formatTime(timeLeft)}
//           </div>
//         </div>

//         <div className="flex gap-2 justify-center">
//           <button
//             onClick={() => startTimer(15)}
//             className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
//           >
//             15 {language === 'en' ? 'min' : 'मिनट'}
//           </button>
//           <button
//             onClick={() => startTimer(30)}
//             className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
//           >
//             30 {language === 'en' ? 'min' : 'मिनट'}
//           </button>
//           <button
//             onClick={() => startTimer(60)}
//             className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
//           >
//             1 {language === 'en' ? 'hour' : 'घंटा'}
//           </button>
//         </div>

//         <div className="flex gap-2 justify-center">
//           <button
//             onClick={() => setIsRunning(!isRunning)}
//             className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
//           >
//             {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
//             {isRunning ? (language === 'en' ? 'Pause' : 'रोकें') : (language === 'en' ? 'Start' : 'शुरू करें')}
//           </button>
//           <button
//             onClick={() => {
//               setTimeLeft(0);
//               setIsRunning(false);
//             }}
//             className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
//           >
//             <RotateCcw className="w-4 h-4" />
//             {language === 'en' ? 'Reset' : 'रीसेट'}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// Expert Consultation Component
const ExpertConsultation = ({ language }) => {
  const [selectedExpert, setSelectedExpert] = useState(null);

  const experts = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      specialty: { en: 'Crop Pathologist', hi: 'फसल रोग विशेषज्ञ' },
      experience: '15+ years',
      rating: 4.8,
      phone: '+91-9876543210',
      fee: '₹500/consultation',
      available: true,
      image: '👨‍🌾'
    },
    {
      id: 2,
      name: 'Dr. Priya Sharma',
      specialty: { en: 'Soil Scientist', hi: 'मिट्टी विज्ञानी' },
      experience: '12+ years',
      rating: 4.9,
      phone: '+91-9876543211',
      fee: '₹400/consultation',
      available: true,
      image: '👩‍🌾'
    }
  ];

  return (
    <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <Users className="w-6 h-6 text-teal-600" />
        <h3 className="text-xl font-semibold text-gray-800">
          {language === 'en' ? 'Expert Consultation' : 'विशेषज्ञ सलाह'}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {experts.map(expert => (
          <div key={expert.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="text-4xl">{expert.image}</div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">{expert.name}</h4>
                <p className="text-sm text-gray-600">{expert.specialty[language]}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(expert.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                    ))}
                    <span className="text-sm text-gray-600">({expert.rating})</span>
                  </div>
                </div>
                <div className="mt-2 space-y-1 text-sm">
                  <div className="text-gray-600">{expert.experience} experience</div>
                  <div className="text-green-600 font-medium">{expert.fee}</div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => window.open(`tel:${expert.phone}`)}
                    className="flex items-center gap-1 px-3 py-1 bg-teal-600 text-white text-sm rounded-lg hover:bg-teal-700 transition-colors"
                  >
                    <Phone className="w-3 h-3" />
                    {language === 'en' ? 'Call' : 'कॉल करें'}
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                    <MessageCircle className="w-3 h-3" />
                    {language === 'en' ? 'Chat' : 'चैट'}
                  </button>
                </div>
              </div>
              <div className={`w-3 h-3 rounded-full ${expert.available ? 'bg-green-500' : 'bg-red-500'}`}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Market Price Tracker
const MarketPriceTracker = ({ language }) => {
  const [selectedCrop, setSelectedCrop] = useState('rice');
  
  const marketData = {
    rice: {
      current: 2250,
      trend: 'up',
      change: '+5.2%',
      forecast: { en: 'Expected to rise further', hi: 'और वृद्धि की उम्मीद' }
    },
    wheat: {
      current: 2180,
      trend: 'down',
      change: '-2.1%',
      forecast: { en: 'Stable in coming weeks', hi: 'आने वाले सप्ताह में स्थिर' }
    },
    maize: {
      current: 1950,
      trend: 'up',
      change: '+8.7%',
      forecast: { en: 'High demand expected', hi: 'उच्च मांग की उम्मीद' }
    }
  };

  const crops = {
    rice: { en: 'Rice', hi: 'चावल' },
    wheat: { en: 'Wheat', hi: 'गेहूं' },
    maize: { en: 'Maize', hi: 'मक्का' }
  };

  return (
    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <TrendingUp className="w-6 h-6 text-yellow-600" />
        <h3 className="text-xl font-semibold text-gray-800">
          {language === 'en' ? 'Market Prices' : 'बाज़ार भाव'}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(marketData).map(([cropKey, data]) => (
          <div key={cropKey} className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-800">{crops[cropKey][language]}</h4>
              <div className={`flex items-center gap-1 text-sm ${
                data.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                <TrendingUp className={`w-4 h-4 ${data.trend === 'down' ? 'rotate-180' : ''}`} />
                {data.change}
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-800 mb-1">
              ₹{data.current.toLocaleString('en-IN')}/quintal
            </div>
            <div className="text-sm text-gray-600">
              {data.forecast[language]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Fertilizer Calculator
const FertilizerCalculator = ({ selectedCrop, language }) => {
  const [area, setArea] = useState(1);
  const [soilType, setSoilType] = useState('loamy');
  const [showRecommendation, setShowRecommendation] = useState(false);

  const fertilizers = {
    rice: {
      urea: { kg: 130, cost: 6.5 },
      dap: { kg: 65, cost: 24 },
      potash: { kg: 35, cost: 17 }
    },
    wheat: {
      urea: { kg: 100, cost: 6.5 },
      dap: { kg: 50, cost: 24 },
      potash: { kg: 25, cost: 17 }
    }
  };

  const calculateFertilizer = () => {
    if (!selectedCrop || !fertilizers[selectedCrop.id]) return null;
    
    const cropFertilizers = fertilizers[selectedCrop.id];
    let total = 0;
    const recommendations = [];

    Object.entries(cropFertilizers).forEach(([name, data]) => {
      const quantity = data.kg * area;
      const cost = quantity * data.cost;
      total += cost;
      
      recommendations.push({
        name: name.toUpperCase(),
        quantity,
        cost
      });
    });

    return { recommendations, total };
  };

  const calculation = calculateFertilizer();

  return (
    <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <Sprout className="w-6 h-6 text-emerald-600" />
        <h3 className="text-xl font-semibold text-gray-800">
          {language === 'en' ? 'Fertilizer Calculator' : 'उर्वरक कैलकुलेटर'}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {language === 'en' ? 'Area (Hectares)' : 'क्षेत्रफल (हेक्टेयर)'}
          </label>
          <input
            type="number"
            value={area}
            onChange={(e) => setArea(parseFloat(e.target.value) || 0)}
            min="0.1"
            step="0.1"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {language === 'en' ? 'Soil Type' : 'मिट्टी का प्रकार'}
          </label>
          <select
            value={soilType}
            onChange={(e) => setSoilType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
          >
            <option value="clay">{language === 'en' ? 'Clay' : 'चिकनी'}</option>
            <option value="loamy">{language === 'en' ? 'Loamy' : 'दोमट'}</option>
            <option value="sandy">{language === 'en' ? 'Sandy' : 'बलुई'}</option>
          </select>
        </div>

        <button
          onClick={() => setShowRecommendation(true)}
          className="flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors h-fit self-end"
        >
          <Calculator className="w-5 h-5" />
          {language === 'en' ? 'Calculate' : 'गणना करें'}
        </button>
      </div>

      {showRecommendation && calculation && (
        <div className="bg-white p-4 rounded-lg border border-emerald-200">
          <h4 className="font-semibold text-gray-800 mb-3">
            {language === 'en' ? 'Fertilizer Recommendation' : 'उर्वरक की सिफारिश'}
          </h4>
          
          <div className="space-y-2">
            {calculation.recommendations.map((item, index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                <div>
                  <span className="font-medium">{item.name}</span>
                  <span className="text-sm text-gray-600 ml-2">({item.quantity} kg)</span>
                </div>
                <span className="font-semibold text-emerald-600">
                  ₹{item.cost.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-200 pt-3 mt-3">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">
                {language === 'en' ? 'Total Cost:' : 'कुल लागत:'}
              </span>
              <span className="text-xl font-bold text-emerald-600">
                ₹{calculation.total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Crop Selector Component (Updated)
const CropSelector = ({ crops, selectedCrop, onCropSelect, language }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        {language === 'en' ? 'Select Crop' : 'फसल चुनें'}
      </h2>
      
      <div className="relative mb-6">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full md:w-64 bg-white border border-gray-300 rounded-lg px-4 py-3 text-left focus:ring-2 focus:ring-green-500 focus:border-transparent flex items-center justify-between shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{selectedCrop?.icon || '🌾'}</span>
            <div>
              <span className="font-medium text-gray-800">
                {selectedCrop ? selectedCrop.cropName[language] : (language === 'en' ? 'Choose a crop...' : 'फसल चुनें...')}
              </span>
              {selectedCrop && (
                <div className="text-sm text-gray-500">
                  {selectedCrop.expectedYield[language]}
                </div>
              )}
            </div>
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
                className="w-full px-4 py-3 text-left hover:bg-green-50 flex items-center gap-3 border-b border-gray-100 last:border-b-0 transition-colors"
              >
                <span className="text-2xl">{crop.icon}</span>
                <div>
                  <div className="font-medium text-gray-800">{crop.cropName[language]}</div>
                  <div className="text-sm text-gray-500">
                    {crop.duration[language]} • {crop.expectedYield[language]}
                  </div>
                  <div className="text-xs text-green-600 font-medium">
                    {crop.marketPrice[language]}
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

// Enhanced StepCard Component
const StepCard = ({ step, language, totalSteps }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <div className={`bg-white rounded-xl shadow-sm border-2 transition-all duration-200 p-6 mb-4 ${
      isCompleted ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300'
    }`}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold transition-colors ${
            isCompleted ? 'bg-green-500 text-white' : 'bg-green-100 text-green-600'
          }`}>
            {isCompleted ? <CheckCircle className="w-6 h-6" /> : step.stepNumber}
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
          
          <div className="flex flex-wrap gap-4 text-sm mb-3">
            <div className="flex items-center gap-2 text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{step.duration[language]}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <Calendar className="w-4 h-4" />
              <span>{step.season[language]}</span>
            </div>
            {step.cost && (
              <div className="flex items-center gap-2 text-gray-500">
                <DollarSign className="w-4 h-4" />
                <span>{step.cost[language]}</span>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setIsCompleted(!isCompleted)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isCompleted 
                  ? 'bg-green-500 text-white hover:bg-green-600' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {isCompleted 
                ? (language === 'en' ? 'Completed' : 'पूर्ण') 
                : (language === 'en' ? 'Mark Complete' : 'पूर्ण करें')
              }
            </button>
            
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
            >
              {isExpanded 
                ? (language === 'en' ? 'Less Info' : 'कम जानकारी') 
                : (language === 'en' ? 'More Info' : 'अधिक जानकारी')
              }
            </button>
          </div>

          {isExpanded && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-800 mb-2">
                {language === 'en' ? 'Additional Tips:' : 'अतिरिक्त सुझाव:'}
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• {language === 'en' ? 'Monitor weather conditions before starting' : 'शुरू करने से पहले मौसम की स्थिति पर नज़र रखें'}</li>
                <li>• {language === 'en' ? 'Use quality tools and materials' : 'गुणवत्तापूर्ण उपकरण और सामग्री का उपयोग करें'}</li>
                <li>• {language === 'en' ? 'Keep records of activities' : 'गतिविधियों का रिकॉर्ड रखें'}</li>
              </ul>
            </div>
          )}
        </div>
        
        <div className="flex-shrink-0 text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
          {step.stepNumber}/{totalSteps}
        </div>
      </div>
    </div>
  );
};

// Enhanced TipsSection Component
const TipsSection = ({ tips, language }) => {
  if (!tips || tips.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 mb-8 border border-yellow-200">
      <div className="flex items-center gap-3 mb-6">
        <Lightbulb className="w-6 h-6 text-yellow-600" />
        <h2 className="text-xl font-semibold text-gray-800">
          {language === 'en' ? 'Expert Tips' : 'विशेषज्ञ सुझाव'}
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((tip, index) => (
          <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-yellow-200 hover:shadow-md transition-shadow">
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

// Enhanced AiQuestionBox Component
const AiQuestionBox = ({ language, selectedCrop }) => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);

  const mockAiResponses = {
    en: [
      "Based on your location and current weather conditions, I recommend adjusting your irrigation schedule. The soil moisture looks optimal for the next 3 days.",
      "For organic pest control, try neem oil spray mixed with soap solution. Apply during early morning or late evening for best results.",
      "Your crop is in the tillering stage. This is the perfect time to apply the second dose of nitrogen fertilizer. Use 25% of total recommended dose.",
      "I notice some yellow leaves in your uploaded photo. This could be nitrogen deficiency or overwatering. Check soil drainage and apply balanced fertilizer.",
      "Market prices for your crop are expected to rise by 8-12% in the next month. Consider storing your harvest if you have proper facilities."
    ],
    hi: [
      "आपके स्थान और वर्तमान मौसम की स्थिति के आधार पर, मैं सिंचाई कार्यक्रम में संशोधन की सलाह देता हूं। अगले 3 दिनों के लिए मिट्टी की नमी उचित दिख रही है।",
      "जैविक कीट नियंत्रण के लिए, नीम के तेल में साबुन का घोल मिलाकर छिड़काव करें। सुबह जल्दी या शाम को छिड़काव करने से बेहतर परिणाम मिलेंगे।",
      "आपकी फसल कल्ले फूटने की अवस्था में है। यह नाइट्रोजन उर्वरक की दूसरी खुराक देने का सही समय है। कुल सुझाई गई मात्रा का 25% उपयोग करें।",
      "आपकी अपलोड की गई तस्वीर में मुझे पीली पत्तियां दिख रही हैं। यह नाइट्रोजन की कमी या अधिक पानी हो सकता है। मिट्टी की जल निकासी जांचें और संतुलित उर्वरक डालें।",
      "आपकी फसल के बाज़ार भाव अगले महीने में 8-12% बढ़ने की उम्मीद है। यदि आपके पास उचित भंडारण सुविधा है तो फसल को स्टोर करने पर विचार करें।"
    ]
  };

  const quickQuestions = {
    en: [
      "When should I apply fertilizer?",
      "How to control pests naturally?",
      "What's the best irrigation schedule?",
      "How to increase crop yield?"
    ],
    hi: [
      "खाद कब डालना चाहिए?",
      "प्राकृतिक तरीके से कीट नियंत्रण कैसे करें?",
      "सबसे अच्छा सिंचाई कार्यक्रम क्या है?",
      "फसल की उत्पादकता कैसे बढ़ाएं?"
    ]
  };

  const handleSubmit = (questionText = question) => {
    if (!questionText.trim()) return;
    
    setIsLoading(true);
    
    // Add question to chat history
    const newChatHistory = [...chatHistory, { type: 'question', text: questionText, timestamp: new Date() }];
    setChatHistory(newChatHistory);
    setQuestion('');
    
    // Simulate AI response delay
    setTimeout(() => {
      const responses = mockAiResponses[language];
      let randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      // Add crop-specific context
      if (selectedCrop) {
        randomResponse = `For ${selectedCrop.cropName[language]}: ${randomResponse}`;
      }
      
      setResponse(randomResponse);
      setChatHistory(prev => [...prev, { type: 'response', text: randomResponse, timestamp: new Date() }]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
      <div className="flex items-center gap-3 mb-6">
        <MessageCircle className="w-6 h-6 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-800">
          {language === 'en' ? 'AI Farm Assistant' : 'AI फार्म सहायक'}
        </h2>
        <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
          {language === 'en' ? 'Online' : 'ऑनलाइन'}
        </div>
      </div>

      {/* Quick Question Buttons */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">
          {language === 'en' ? 'Quick questions:' : 'त्वरित प्रश्न:'}
        </p>
        <div className="flex flex-wrap gap-2">
          {quickQuestions[language].map((q, index) => (
            <button
              key={index}
              onClick={() => handleSubmit(q)}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
      
      {/* Chat History */}
      {chatHistory.length > 0 && (
        <div className="mb-4 max-h-60 overflow-y-auto space-y-3 bg-white rounded-lg p-4 border border-blue-100">
          {chatHistory.map((chat, index) => (
            <div key={index} className={`flex gap-3 ${chat.type === 'question' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs px-4 py-2 rounded-lg ${
                chat.type === 'question' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                <p className="text-sm">{chat.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {chat.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="space-y-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={language === 'en' ? 'Ask about crops, weather, market prices, diseases...' : 'फसल, मौसम, बाज़ार भाव, रोगों के बारे में पूछें...'}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
          />
          <button
            onClick={() => handleSubmit()}
            disabled={!question.trim() || isLoading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            {language === 'en' ? 'Ask' : 'पूछें'}
          </button>
        </div>
        
        {isLoading && (
          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 text-gray-500">
                  <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                  {language === 'en' ? 'AI is analyzing your question...' : 'AI आपके प्रश्न का विश्लेषण कर रहा है...'}
                </div>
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
  const [activeTab, setActiveTab] = useState('guide');

  useEffect(() => {
    if (enhancedCropData.length > 0 && !selectedCrop) {
      setSelectedCrop(enhancedCropData[0]);
    }
  }, [selectedCrop]);

  const handleCropSelect = (crop) => {
    setSelectedCrop(crop);
  };

  const tabs = [
    { id: 'guide', label: { en: 'Growing Guide', hi: 'खेती गाइड' }, icon: Sprout },
    { id: 'tools', label: { en: 'Smart Tools', hi: 'स्मार्ट टूल्स' }, icon: Calculator },
    { id: 'market', label: { en: 'Market & Prices', hi: 'बाज़ार और भाव' }, icon: TrendingUp },
    { id: 'expert', label: { en: 'Expert Help', hi: 'विशेषज्ञ सहायता' }, icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              {language === 'en' ? 'Smart Farm Assistant' : 'स्मार्ट फार्म सहायक'}
            </h1>
            <p className="text-gray-600 text-lg">
              {language === 'en' 
                ? 'AI-powered farming guidance for maximum productivity'
                : 'अधिकतम उत्पादकता के लिए AI-संचालित खेती मार्गदर्शन'
              }
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Globe className="w-4 h-4" />
              {language === 'en' ? 'हिंदी' : 'English'}
            </button>
            
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              {language === 'en' ? 'AI Active' : 'AI सक्रिय'}
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-xl shadow-sm border">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id 
                    ? 'bg-green-600 text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label[language]}
              </button>
            );
          })}
        </div>

        {/* Weather Widget - Always visible */}
        <WeatherWidget language={language} />

        {/* Content based on active tab */}
        {activeTab === 'guide' && (
          <>
            {/* Crop Selector */}
            <CropSelector 
              crops={enhancedCropData}
              selectedCrop={selectedCrop}
              onCropSelect={handleCropSelect}
              language={language}
            />

            {/* Selected Crop Info */}
            {selectedCrop && (
              <>
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-8 mb-8 shadow-lg">
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <span className="text-6xl">{selectedCrop.icon}</span>
                    <div className="flex-1">
                      <h2 className="text-3xl font-bold mb-4">
                        {selectedCrop.cropName[language]}
                      </h2>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <div>
                            <div className="opacity-80">Duration</div>
                            <div className="font-medium">{selectedCrop.duration[language]}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          <div>
                            <div className="opacity-80">Expected Yield</div>
                            <div className="font-medium">{selectedCrop.expectedYield[language]}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          <div>
                            <div className="opacity-80">Market Price</div>
                            <div className="font-medium">{selectedCrop.marketPrice[language]}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Sprout className="w-4 h-4" />
                          <div>
                            <div className="opacity-80">Profit Margin</div>
                            <div className="font-medium">{selectedCrop.profitMargin[language]}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Growing Steps */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                    {language === 'en' ? 'Step-by-Step Growing Guide' : 'चरणबद्ध खेती गाइड'}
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

                {/* Common Issues */}
                {selectedCrop.commonIssues && selectedCrop.commonIssues.length > 0 && (
                  <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 mb-8 border border-red-200">
                    <div className="flex items-center gap-3 mb-6">
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                      <h2 className="text-xl font-semibold text-gray-800">
                        {language === 'en' ? 'Common Issues & Solutions' : 'सामान्य समस्याएं और समाधान'}
                      </h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedCrop.commonIssues.map((issue, index) => (
                        <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-red-200">
                          <div className="flex items-start gap-3">
                            <span className="text-xl">{issue.icon}</span>
                            <div>
                              <h4 className="font-medium text-red-800 mb-2">
                                {issue.issue[language]}
                              </h4>
                              <p className="text-sm text-gray-600 mb-2">
                                <strong>{language === 'en' ? 'Symptoms:' : 'लक्षण:'}</strong> {issue.symptoms[language]}
                              </p>
                              <p className="text-sm text-green-700">
                                <strong>{language === 'en' ? 'Solution:' : 'समाधान:'}</strong> {issue.solution[language]}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Question Box */}
                <AiQuestionBox language={language} selectedCrop={selectedCrop} />
              </>
            )}
          </>
        )}

        {activeTab === 'tools' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {language === 'en' ? 'Smart Farming Tools' : 'स्मार्ट खेती के उपकरण'}
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <ProfitCalculator selectedCrop={selectedCrop} language={language} />
                <FertilizerCalculator selectedCrop={selectedCrop} language={language} />
              </div>
              <div>
                <DiseaseIdentification language={language} />
                {/* <TaskTimer language={language} /> */}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'market' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {language === 'en' ? 'Market Intelligence' : 'बाज़ार जानकारी'}
            </h2>
            
            <MarketPriceTracker language={language} />
            
            {selectedCrop && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {language === 'en' ? 'Investment Analysis' : 'निवेश विश्लेषण'} - {selectedCrop.cropName[language]}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">{selectedCrop.investmentRequired[language]}</div>
                    <div className="text-sm text-gray-600">{language === 'en' ? 'Investment/Hectare' : 'निवेश/हेक्टेयर'}</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">{selectedCrop.expectedYield[language]}</div>
                    <div className="text-sm text-gray-600">{language === 'en' ? 'Expected Yield' : 'अपेक्षित उत्पादन'}</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">{selectedCrop.marketPrice[language]}</div>
                    <div className="text-sm text-gray-600">{language === 'en' ? 'Current Price' : 'वर्तमान भाव'}</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600">{selectedCrop.profitMargin[language]}</div>
                    <div className="text-sm text-gray-600">{language === 'en' ? 'Profit Margin' : 'लाभ मार्जिन'}</div>
                  </div>
                </div>
              </div>
            )}
            
            <AiQuestionBox language={language} selectedCrop={selectedCrop} />
          </div>
        )}

        {activeTab === 'expert' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {language === 'en' ? 'Expert Consultation & Support' : 'विशेषज्ञ सलाह और सहायता'}
            </h2>
            
            <ExpertConsultation language={language} />
            
            {/* Emergency Contacts */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6 border border-red-200">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-semibold text-gray-800">
                  {language === 'en' ? 'Emergency Helplines' : 'आपातकालीन हेल्पलाइन'}
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg border border-red-200">
                  <h4 className="font-medium text-gray-800 mb-2">
                    {language === 'en' ? 'Kisan Call Center' : 'किसान कॉल सेंटर'}
                  </h4>
                  <p className="text-2xl font-bold text-green-600 mb-1">1800-180-1551</p>
                  <p className="text-sm text-gray-600">
                    {language === 'en' ? '24/7 Free Agricultural Advisory' : '24/7 निःशुल्क कृषि सलाह'}
                  </p>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-red-200">
                  <h4 className="font-medium text-gray-800 mb-2">
                    {language === 'en' ? 'Weather Emergency' : 'मौसम आपातकाल'}
                  </h4>
                  <p className="text-2xl font-bold text-blue-600 mb-1">1800-266-6677</p>
                  <p className="text-sm text-gray-600">
                    {language === 'en' ? 'Weather Alerts & Warnings' : 'मौसम अलर्ट और चेतावनी'}
                  </p>
                </div>
              </div>
            </div>
            
            <AiQuestionBox language={language} selectedCrop={selectedCrop} />
          </div>
        )}

        {/* No Crop Selected Message - only for guide tab */}
        {activeTab === 'guide' && !selectedCrop && (
          <div className="text-center py-12">
            <div className="text-8xl mb-6 animate-bounce">🌱</div>
            <h3 className="text-2xl font-medium text-gray-700 mb-4">
              {language === 'en' ? 'Welcome to Smart Farm Assistant' : 'स्मार्ट फार्म सहायक में आपका स्वागत है'}
            </h3>
            <p className="text-gray-500 text-lg mb-6">
              {language === 'en' 
                ? 'Select a crop from the dropdown above to get personalized farming guidance'
                : 'व्यक्तिगत खेती मार्गदर्शन पाने के लिए ऊपर ड्रॉपडाउन से एक फसल चुनें'
              }
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-3">🌾</div>
                <h4 className="font-semibold text-gray-800 mb-2">
                  {language === 'en' ? 'Step-by-Step Guides' : 'चरणबद्ध गाइड'}
                </h4>
                <p className="text-sm text-gray-600">
                  {language === 'en' ? 'Detailed farming instructions for each crop' : 'प्रत्येक फसल के लिए विस्तृत खेती निर्देश'}
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-3">🤖</div>
                <h4 className="font-semibold text-gray-800 mb-2">
                  {language === 'en' ? 'AI-Powered Support' : 'AI-संचालित सहायता'}
                </h4>
                <p className="text-sm text-gray-600">
                  {language === 'en' ? 'Get instant answers to your farming questions' : 'अपने खेती के सवालों के तुरंत जवाब पाएं'}
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-3">📊</div>
                <h4 className="font-semibold text-gray-800 mb-2">
                  {language === 'en' ? 'Smart Analytics' : 'स्मार्ट एनालिटिक्स'}
                </h4>
                <p className="text-sm text-gray-600">
                  {language === 'en' ? 'Profit calculators and market insights' : 'लाभ कैलकुलेटर और बाज़ार जानकारी'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center py-8 mt-12 border-t border-gray-200">
          <p className="text-gray-600">
            {language === 'en' 
              ? 'Empowering farmers with technology for sustainable agriculture'
              : 'टिकाऊ कृषि के लिए प्रौद्योगिकी के साथ किसानों को सशक्त बनाना'
            }
          </p>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm text-gray-500">
            <span>Made with ❤️ for farmers</span>
            <span>•</span>
            <span>Version 2.0</span>
            <span>•</span>
            <span>AI Enabled</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidesTab;