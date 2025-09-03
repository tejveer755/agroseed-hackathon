import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, Globe, Droplets, Thermometer, MapPin, X, 
  TrendingUp, AlertTriangle, Cloud, DollarSign, Calendar,
  BarChart3, Leaf, Shield, Zap, Brain, Target, Award
} from 'lucide-react';
import { data } from '@/data/cropMockData';

// Enhanced Mock Data
const cropMockData = data

// Weather Mock Data
const weatherData = {
  current: { temp: 28, humidity: 65, rainfall: 12, windSpeed: 8 },
  forecast: [
    { day: 'Today', temp: 28, condition: 'Partly Cloudy', rainfall: 12 },
    { day: 'Tomorrow', temp: 30, condition: 'Sunny', rainfall: 0 },
    { day: 'Day 3', temp: 26, condition: 'Rainy', rainfall: 25 }
  ]
};

// AI Insights Component
const AIInsights = ({ crop, language }) => {
  const insights = [
    {
      type: 'success',
      icon: <Brain className="w-4 h-4" />,
      message: language === 'en' 
        ? `${crop.name[language]} has an AI compatibility score of ${crop.aiScore}% for your region`
        : `${crop.name[language]} का आपके क्षेत्र के लिए AI संगतता स्कोर ${crop.aiScore}% है`
    },
    {
      type: 'warning',
      icon: <AlertTriangle className="w-4 h-4" />,
      message: language === 'en'
        ? `Monitor for ${crop.diseases[0]} disease during humid conditions`
        : `नमी की स्थिति में ${crop.diseases[0]} रोग के लिए निगरानी करें`
    },
    {
      type: 'info',
      icon: <Target className="w-4 h-4" />,
      message: language === 'en'
        ? `Optimal planting window: Next 15 days based on weather patterns`
        : `इष्टतम बुआई अवधि: मौसम पैटर्न के आधार पर अगले 15 दिन`
    }
  ];

  return (
    <div className="bg-white/20 rounded-lg p-4 mb-4">
      <h4 className="font-semibold mb-3 flex items-center gap-2">
        <Zap className="w-5 h-5 text-yellow-300" />
        {language === 'en' ? 'AI Insights' : 'AI अंतर्दृष्टि'}
      </h4>
      <div className="space-y-2">
        {insights.map((insight, index) => (
          <div key={index} className="flex items-start gap-2 text-sm">
            <div className={`flex-shrink-0 mt-0.5 ${
              insight.type === 'success' ? 'text-green-300' :
              insight.type === 'warning' ? 'text-yellow-300' : 'text-blue-300'
            }`}>
              {insight.icon}
            </div>
            <span className="opacity-90">{insight.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Weather Widget Component
const WeatherWidget = ({ language }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
        <Cloud className="w-5 h-5 text-blue-600" />
        {language === 'en' ? 'Weather Forecast' : 'मौसम पूर्वानुमान'}
      </h3>
      <div className="grid grid-cols-3 gap-4">
        {weatherData.forecast.map((day, index) => (
          <div key={index} className="text-center">
            <div className="text-sm text-gray-600 mb-1">{day.day}</div>
            <div className="text-2xl mb-1">
              {day.condition === 'Sunny' ? '☀️' : 
               day.condition === 'Rainy' ? '🌧️' : '⛅'}
            </div>
            <div className="font-semibold text-gray-800">{day.temp}°C</div>
            <div className="text-xs text-gray-500">{day.rainfall}mm</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Market Trends Component
const MarketTrends = ({ language }) => {
  const trendingCrops = cropMockData.filter(crop => crop.marketPrice.trend === 'up').slice(0, 3);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-green-600" />
        {language === 'en' ? 'Market Trends' : 'बाजार रुझान'}
      </h3>
      <div className="space-y-3">
        {trendingCrops.map(crop => (
          <div key={crop.id} className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-800">{crop.name[language]}</div>
              <div className="text-sm text-gray-500">
                ₹{crop.marketPrice.current}/quintal
              </div>
            </div>
            <div className="flex items-center gap-1 text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">+₹{crop.marketPrice.change}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Enhanced Crop Card with more details
const EnhancedCropCard = ({ crop, language, onClick }) => {
  const getRiskColor = (risk) => {
    switch(risk) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? '📈' : trend === 'down' ? '📉' : '➡️';
  };

  return (
    <div
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
      onClick={() => onClick && onClick(crop)}
    >
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-32 h-32 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <div className="text-green-600 text-4xl">🌾</div>
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                {crop.name[language]}
              </h3>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-600">AI Score: {crop.aiScore}%</span>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(crop.riskLevel)}`}>
                  {language === 'en' ? `${crop.riskLevel} risk` : `${crop.riskLevel} जोखिम`}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-green-600">₹{crop.marketPrice.current}</div>
              <div className="text-xs text-gray-500 flex items-center gap-1">
                {getTrendIcon(crop.marketPrice.trend)} +₹{crop.marketPrice.change}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4 text-sm">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-orange-500" />
              <span className="text-gray-600">{crop.idealTemperature}</span>
            </div>
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-blue-500" />
              <span className="text-gray-600">{crop.waterRequirement[language]}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-purple-500" />
              <span className="text-gray-600">{crop.growthDuration}</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-green-500" />
              <span className="text-gray-600">{crop.profitability}% profit</span>
            </div>
          </div>

          <div className="mb-3">
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="text-xs font-medium text-gray-500">
                {language === 'en' ? 'Seasons:' : 'मौसम:'}
              </span>
              {crop.seasons.map((season, index) => (
                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  {season[language]}
                </span>
              ))}
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-3">
            {crop.description[language]}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Leaf className="w-3 h-3 text-green-500" />
                <span>Sustainability: {crop.sustainabilityScore}%</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-blue-500" />
                <span>{crop.diseases.length} known diseases</span>
              </div>
            </div>
            <div className="text-xs text-gray-400">
              {language === 'en' ? 'Click for AI analysis' : 'AI विश्लेषण के लिए क्लिक करें'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced Modal with comprehensive details
const EnhancedModal = ({ crop, language, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: language === 'en' ? 'Overview' : 'अवलोकन' },
    { id: 'cultivation', label: language === 'en' ? 'Cultivation' : 'खेती' },
    { id: 'market', label: language === 'en' ? 'Market' : 'बाजार' },
    { id: 'diseases', label: language === 'en' ? 'Diseases' : 'रोग' }
  ];

  const renderTabContent = () => {
    switch(activeTab) {
      case 'overview':
        return (
          <div className="space-y-4">
            <AIInsights crop={crop} language={language} />
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white/10 rounded p-3">
                <strong>{language === 'en' ? 'Growth Duration:' : 'वृद्धि अवधि:'}</strong>
                <div>{crop.growthDuration}</div>
              </div>
              <div className="bg-white/10 rounded p-3">
                <strong>{language === 'en' ? 'Expected Yield:' : 'अपेक्षित उत्पादन:'}</strong>
                <div>{crop.yieldPerAcre}</div>
              </div>
              <div className="bg-white/10 rounded p-3">
                <strong>{language === 'en' ? 'Profitability:' : 'लाभप्रदता:'}</strong>
                <div>{crop.profitability}%</div>
              </div>
              <div className="bg-white/10 rounded p-3">
                <strong>{language === 'en' ? 'Risk Level:' : 'जोखिम स्तर:'}</strong>
                <div className="capitalize">{crop.riskLevel}</div>
              </div>
            </div>
          </div>
        );
      case 'cultivation':
        return (
          <div className="space-y-4">
            <div className="bg-white/10 rounded p-4">
              <h4 className="font-semibold mb-2">
                {language === 'en' ? 'Nutrient Requirements' : 'पोषक तत्व आवश्यकताएं'}
              </h4>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div>Nitrogen: {crop.nutrients.N}</div>
                <div>Phosphorus: {crop.nutrients.P}</div>
                <div>Potassium: {crop.nutrients.K}</div>
              </div>
            </div>
            <div className="bg-white/10 rounded p-4">
              <h4 className="font-semibold mb-2">
                {language === 'en' ? 'Optimal Conditions' : 'इष्टतम स्थितियां'}
              </h4>
              <div className="space-y-2 text-sm">
                <div><strong>Temperature:</strong> {crop.idealTemperature}</div>
                <div><strong>Water:</strong> {crop.waterRequirement[language]}</div>
                <div><strong>Season:</strong> {crop.seasons.map(s => s[language]).join(', ')}</div>
              </div>
            </div>
          </div>
        );
      case 'market':
        return (
          <div className="space-y-4">
            <div className="bg-white/10 rounded p-4">
              <h4 className="font-semibold mb-2">
                {language === 'en' ? 'Current Market Price' : 'वर्तमान बाजार मूल्य'}
              </h4>
              <div className="text-2xl font-bold">₹{crop.marketPrice.current}/quintal</div>
              <div className="text-sm opacity-80">
                {crop.marketPrice.trend === 'up' ? '📈' : '📉'} 
                {crop.marketPrice.change > 0 ? '+' : ''}₹{crop.marketPrice.change} from last month
              </div>
            </div>
            <div className="bg-white/10 rounded p-4">
              <h4 className="font-semibold mb-2">
                {language === 'en' ? 'Profit Analysis' : 'लाभ विश्लेषण'}
              </h4>
              <div className="text-sm space-y-1">
                <div>Expected Revenue: ₹{(crop.marketPrice.current * parseInt(crop.yieldPerAcre.split('-')[0])).toLocaleString()}</div>
                <div>Profitability Score: {crop.profitability}%</div>
                <div className="text-green-300">High demand in local markets</div>
              </div>
            </div>
          </div>
        );
      case 'diseases':
        return (
          <div className="space-y-4">
            <div className="bg-white/10 rounded p-4">
              <h4 className="font-semibold mb-2">
                {language === 'en' ? 'Common Diseases' : 'सामान्य रोग'}
              </h4>
              <div className="space-y-2">
                {crop.diseases.map((disease, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <AlertTriangle className="w-4 h-4 text-yellow-300" />
                    <span>{disease}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/10 rounded p-4">
              <h4 className="font-semibold mb-2">
                {language === 'en' ? 'Prevention Tips' : 'रोकथाम युक्तियां'}
              </h4>
              <div className="text-sm space-y-1 opacity-90">
                <div>• Regular field monitoring</div>
                <div>• Proper water management</div>
                <div>• Use certified seeds</div>
                <div>• Apply recommended fertilizers</div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="pr-12">
            <h2 className="text-3xl font-bold mb-2">{crop.name[language]}</h2>
            <p className="opacity-90 mb-6">{crop.description[language]}</p>

            <div className="flex space-x-1 mb-6 bg-white/10 rounded-lg p-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-white/20 text-white' 
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="min-h-[300px]">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Main Component with enhanced features
const SmartCropAdvisory = () => {
  const [language, setLanguage] = useState('en');
  const [filters, setFilters] = useState({
    searchTerm: '',
    soilType: 'All',
    season: 'All',
    riskLevel: 'All',
    profitability: 'All'
  });
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [filteredCrops, setFilteredCrops] = useState(cropMockData);
  const [sortBy, setSortBy] = useState('aiScore');

  useEffect(() => {
    let filtered = [...cropMockData];

    // Apply filters
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(crop =>
        crop.name.en.toLowerCase().includes(searchLower) ||
        crop.name.hi.toLowerCase().includes(searchLower)
      );
    }

    if (filters.soilType !== 'All') {
      filtered = filtered.filter(crop =>
        crop.soilTypes.some(soil => soil.en === filters.soilType)
      );
    }

    if (filters.season !== 'All') {
      filtered = filtered.filter(crop =>
        crop.seasons.some(season => season.en === filters.season)
      );
    }

    if (filters.riskLevel !== 'All') {
      filtered = filtered.filter(crop => crop.riskLevel === filters.riskLevel);
    }

    if (filters.profitability !== 'All') {
      const threshold = parseInt(filters.profitability);
      filtered = filtered.filter(crop => crop.profitability >= threshold);
    }

    // Sort crops
    filtered.sort((a, b) => {
      switch(sortBy) {
        case 'aiScore': return b.aiScore - a.aiScore;
        case 'profitability': return b.profitability - a.profitability;
        case 'marketPrice': return b.marketPrice.current - a.marketPrice.current;
        case 'sustainability': return b.sustainabilityScore - a.sustainabilityScore;
        default: return 0;
      }
    });

    setFilteredCrops(filtered);
  }, [filters, sortBy]);

  const handleCloseModal = () => {
    setSelectedCrop(null);
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && selectedCrop) {
        handleCloseModal();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [selectedCrop]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Brain className="w-10 h-10" />
                {language === 'en' ? 'AI-Powered Crop Advisory' : 'AI-संचालित फसल सलाहकार'}
              </h1>
              <p className="text-green-100 text-lg">
                {language === 'en'
                  ? 'Smart farming decisions powered by artificial intelligence'
                  : 'कृत्रिम बुद्धिमत्ता द्वारा संचालित स्मार्ट खेती निर्णय'
                }
              </p>
            </div>
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors"
            >
              <Globe className="w-5 h-5" />
              {language === 'en' ? 'हिंदी' : 'English'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{filteredCrops.length}</h3>
                <p className="text-gray-600">{language === 'en' ? 'Crop Options' : 'फसल विकल्प'}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{weatherData.current.temp}°C</h3>
                <p className="text-gray-600">{language === 'en' ? 'Temperature' : 'तापमान'}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Thermometer className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{weatherData.current.rainfall}mm</h3>
                <p className="text-gray-600">{language === 'en' ? 'Rainfall' : 'वर्षा'}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Droplets className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {Math.round(filteredCrops.reduce((acc, crop) => acc + crop.aiScore, 0) / filteredCrops.length)}%
                </h3>
                <p className="text-gray-600">{language === 'en' ? 'Avg AI Score' : 'औसत AI स्कोर'}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Side Widgets Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <WeatherWidget language={language} />
          <MarketTrends language={language} />
          
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-600" />
              {language === 'en' ? 'Quick Actions' : 'त्वरित कार्य'}
            </h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg hover:from-green-100 hover:to-emerald-100 transition-colors">
                <div className="font-medium text-gray-800">🤖 AI Crop Selector</div>
                <div className="text-sm text-gray-600">Get personalized recommendations</div>
              </button>
              <button className="w-full text-left p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg hover:from-blue-100 hover:to-indigo-100 transition-colors">
                <div className="font-medium text-gray-800">📱 Disease Scanner</div>
                <div className="text-sm text-gray-600">Upload plant photos for analysis</div>
              </button>
              <button className="w-full text-left p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg hover:from-purple-100 hover:to-pink-100 transition-colors">
                <div className="font-medium text-gray-800">💰 Profit Calculator</div>
                <div className="text-sm text-gray-600">Estimate returns on investment</div>
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <Filter className="w-5 h-5 text-green-600" />
            {language === 'en' ? 'Advanced Filters' : 'उन्नत फिल्टर'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'en' ? 'Search Crop' : 'फसल खोजें'}
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={filters.searchTerm}
                  onChange={(e) => setFilters({ ...filters, searchTerm: e.target.value })}
                  placeholder={language === 'en' ? 'Enter crop name...' : 'फसल का नाम दर्ज करें...'}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'en' ? 'Soil Type' : 'मिट्टी का प्रकार'}
              </label>
              <select
                value={filters.soilType}
                onChange={(e) => setFilters({ ...filters, soilType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="All">{language === 'en' ? 'All Types' : 'सभी प्रकार'}</option>
                <option value="Loamy">{language === 'en' ? 'Loamy' : 'दोमट मिट्टी'}</option>
                <option value="Clay">{language === 'en' ? 'Clay' : 'चिकनी मिट्टी'}</option>
                <option value="Sandy">{language === 'en' ? 'Sandy' : 'बलुई मिट्टी'}</option>
                <option value="Black">{language === 'en' ? 'Black' : 'काली मिट्टी'}</option>
                <option value="Alluvial">{language === 'en' ? 'Alluvial' : 'जलोढ़ मिट्टी'}</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'en' ? 'Season' : 'मौसम'}
              </label>
              <select
                value={filters.season}
                onChange={(e) => setFilters({ ...filters, season: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="All">{language === 'en' ? 'All Seasons' : 'सभी मौसम'}</option>
                <option value="Kharif">{language === 'en' ? 'Kharif' : 'खरीफ'}</option>
                <option value="Rabi">{language === 'en' ? 'Rabi' : 'रबी'}</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'en' ? 'Risk Level' : 'जोखिम स्तर'}
              </label>
              <select
                value={filters.riskLevel}
                onChange={(e) => setFilters({ ...filters, riskLevel: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="All">{language === 'en' ? 'All Levels' : 'सभी स्तर'}</option>
                <option value="low">{language === 'en' ? 'Low Risk' : 'कम जोखिम'}</option>
                <option value="medium">{language === 'en' ? 'Medium Risk' : 'मध्यम जोखिम'}</option>
                <option value="high">{language === 'en' ? 'High Risk' : 'उच्च जोखिम'}</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'en' ? 'Min Profitability' : 'न्यूनतम लाभप्रदता'}
              </label>
              <select
                value={filters.profitability}
                onChange={(e) => setFilters({ ...filters, profitability: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="All">{language === 'en' ? 'Any' : 'कोई भी'}</option>
                <option value="70">70%+</option>
                <option value="80">80%+</option>
                <option value="90">90%+</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <label className="block text-sm font-medium text-gray-700">
                {language === 'en' ? 'Sort by:' : 'इससे क्रमबद्ध करें:'}
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="aiScore">{language === 'en' ? 'AI Score' : 'AI स्कोर'}</option>
                <option value="profitability">{language === 'en' ? 'Profitability' : 'लाभप्रदता'}</option>
                <option value="marketPrice">{language === 'en' ? 'Market Price' : 'बाजार मूल्य'}</option>
                <option value="sustainability">{language === 'en' ? 'Sustainability' : 'स्थिरता'}</option>
              </select>
            </div>
            
            <div className="text-sm text-gray-500">
              {filteredCrops.length} {language === 'en' ? 'crops found' : 'फसलें मिलीं'}
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {language === 'en' ? '🚀 AI-Recommended Crops' : '🚀 AI-अनुशंसित फसलें'}
            </h2>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                {language === 'en' ? 'Updated Live' : 'लाइव अपडेट'}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {filteredCrops.length > 0 ? (
              filteredCrops.map(crop => (
                <EnhancedCropCard
                  key={crop.id}
                  crop={crop}
                  language={language}
                  onClick={setSelectedCrop}
                />
              ))
            ) : (
              <div className="text-center py-16">
                <div className="text-8xl mb-4">🤖</div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  {language === 'en' ? 'No crops match your criteria' : 'आपके मानदंडों से कोई फसल मेल नहीं खाती'}
                </h3>
                <p className="text-gray-500 mb-6">
                  {language === 'en'
                    ? 'Try adjusting your filters or let our AI suggest the best options'
                    : 'अपने फिल्टर समायोजित करने का प्रयास करें या हमारे AI को सर्वोत्तम विकल्प सुझाने दें'
                  }
                </p>
                <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-colors">
                  {language === 'en' ? '🧠 Get AI Suggestions' : '🧠 AI सुझाव प्राप्त करें'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer Stats */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-800">10,000+</div>
              <div className="text-gray-600">{language === 'en' ? 'Farmers Helped' : 'किसानों की मदद की'}</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">95%</div>
              <div className="text-gray-600">{language === 'en' ? 'Accuracy Rate' : 'सटीकता दर'}</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">24/7</div>
              <div className="text-gray-600">{language === 'en' ? 'AI Support' : 'AI सहायता'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Modal */}
      {selectedCrop && (
        <EnhancedModal
          crop={selectedCrop}
          language={language}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default SmartCropAdvisory;