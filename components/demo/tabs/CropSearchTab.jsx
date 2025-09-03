import React, { useState, useEffect } from 'react';
import { Search, Filter, Globe, Droplets, Thermometer, MapPin } from 'lucide-react';
import { data } from '@/data/cropMockData';

// Mock data - would normally be imported from @/data/cropMockData.json
const cropMockData = data
// PopularCrops Component
const PopularCrops = ({ crops, language, onCropSelect }) => {
  const popularCrops = crops.filter(crop => crop.isPopular);

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        {language === 'en' ? 'Popular Crops' : 'लोकप्रिय फसलें'}
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {popularCrops.map(crop => (
          <div
            key={crop.id}
            onClick={() => onCropSelect(crop)}
            className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <div className="w-full h-24 bg-green-100 rounded-lg mb-3 flex items-center justify-center">
              <div className="text-green-600 text-3xl">🌱</div>
            </div>
            <h3 className="font-medium text-sm text-center text-gray-800">
              {crop.name[language]}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

// SearchFilters Component
const SearchFilters = ({ filters, onFiltersChange, language }) => {
  const soilTypeOptions = [
    { en: 'All', hi: 'सभी' },
    { en: 'Loamy', hi: 'दोमट मिट्टी' },
    { en: 'Clay', hi: 'चिकनी मिट्टी' },
    { en: 'Sandy', hi: 'बलुई मिट्टी' },
    { en: 'Black', hi: 'काली मिट्टी' },
    { en: 'Alluvial', hi: 'जलोढ़ मिट्टी' }
  ];

  const seasonOptions = [
    { en: 'All', hi: 'सभी' },
    { en: 'Kharif', hi: 'खरीफ' },
    { en: 'Rabi', hi: 'रबी' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
        <Filter className="w-5 h-5 text-green-600" />
        {language === 'en' ? 'Search Filters' : 'खोज फिल्टर'}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {language === 'en' ? 'Search Crop' : 'फसल खोजें'}
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={filters.searchTerm}
              onChange={(e) => onFiltersChange({ ...filters, searchTerm: e.target.value })}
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
            onChange={(e) => onFiltersChange({ ...filters, soilType: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            {soilTypeOptions.map(option => (
              <option key={option.en} value={option.en}>
                {option[language]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {language === 'en' ? 'Season' : 'मौसम'}
          </label>
          <select
            value={filters.season}
            onChange={(e) => onFiltersChange({ ...filters, season: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            {seasonOptions.map(option => (
              <option key={option.en} value={option.en}>
                {option[language]}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

// CropCard Component
const CropCard = ({ crop, language, onClick }) => {
  const getWaterColor = (requirement) => {
    const req = requirement[language].toLowerCase();
    if (req.includes('high') || req.includes('अधिक')) return 'text-red-600';
    if (req.includes('medium') || req.includes('मध्यम')) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 cursor-pointer"
      onClick={() => onClick && onClick(crop)}
    >
      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-24 h-24 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <div className="text-green-600 text-3xl">🌾</div>
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            {crop.name[language]}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3 text-sm">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-orange-500" />
              <span className="text-gray-600">{crop.idealTemperature}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Droplets className={`w-4 h-4 ${getWaterColor(crop.waterRequirement)}`} />
              <span className="text-gray-600">{crop.waterRequirement[language]}</span>
            </div>
            
            <div className="text-gray-600">
              <strong>{language === 'en' ? 'Yield:' : 'उत्पादन:'}</strong> {crop.yieldPerAcre}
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
            
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-medium text-gray-500">
                {language === 'en' ? 'Soil:' : 'मिट्टी:'}
              </span>
              {crop.soilTypes.map((soil, index) => (
                <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                  {soil[language]}
                </span>
              ))}
            </div>
          </div>
          
          <p className="text-gray-600 text-sm line-clamp-2">
            {crop.description[language]}
          </p>
          
          {crop.seedSources && crop.seedSources.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <MapPin className="w-3 h-3" />
                <span>
                  {language === 'en' ? 'Nearest seed source:' : 'निकटतम बीज स्रोत:'} 
                  {crop.seedSources[0].name} ({crop.seedSources[0].distanceKm} km)
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main CropSearchTab Component
const CropSearchTab = () => {
  const [language, setLanguage] = useState('en');
  const [filters, setFilters] = useState({
    searchTerm: '',
    soilType: 'All',
    season: 'All'
  });
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [filteredCrops, setFilteredCrops] = useState(cropMockData);

  // Filter crops based on search criteria
  useEffect(() => {
    let filtered = cropMockData;

    // Filter by search term
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(crop => 
        crop.name.en.toLowerCase().includes(searchLower) ||
        crop.name.hi.toLowerCase().includes(searchLower)
      );
    }

    // Filter by soil type
    if (filters.soilType !== 'All') {
      filtered = filtered.filter(crop =>
        crop.soilTypes.some(soil => soil.en === filters.soilType)
      );
    }

    // Filter by season
    if (filters.season !== 'All') {
      filtered = filtered.filter(crop =>
        crop.seasons.some(season => season.en === filters.season)
      );
    }

    setFilteredCrops(filtered);
  }, [filters]);

  const handlePopularCropSelect = (crop) => {
    // Pre-fill filters based on selected crop
    const newFilters = {
      searchTerm: crop.name[language],
      soilType: crop.soilTypes[0]?.en || 'All',
      season: crop.seasons[0]?.en || 'All'
    };
    setFilters(newFilters);
    setSelectedCrop(crop);
  };

  const handleCropCardClick = (crop) => {
    setSelectedCrop(crop);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {language === 'en' ? 'Crop Search & Recommendations' : 'फसल खोज और सुझाव'}
            </h1>
            <p className="text-gray-600">
              {language === 'en' 
                ? 'Find the best crops for your soil and season'
                : 'अपनी मिट्टी और मौसम के लिए सर्वोत्तम फसलें खोजें'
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

        {/* Popular Crops */}
        <PopularCrops 
          crops={cropMockData}
          language={language}
          onCropSelect={handlePopularCropSelect}
        />

        {/* Search Filters */}
        <SearchFilters 
          filters={filters}
          onFiltersChange={setFilters}
          language={language}
        />

        {/* Results */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            {language === 'en' ? 'Crop Recommendations' : 'फसल सुझाव'} 
            <span className="text-sm font-normal text-gray-500 ml-2">
              ({filteredCrops.length} {language === 'en' ? 'results' : 'परिणाम'})
            </span>
          </h2>
          
          <div className="space-y-4">
            {filteredCrops.length > 0 ? (
              filteredCrops.map(crop => (
                <CropCard 
                  key={crop.id}
                  crop={crop}
                  language={language}
                  onClick={handleCropCardClick}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-medium text-gray-700 mb-2">
                  {language === 'en' ? 'No crops found' : 'कोई फसल नहीं मिली'}
                </h3>
                <p className="text-gray-500">
                  {language === 'en' 
                    ? 'Try adjusting your search filters'
                    : 'अपने खोज फिल्टर को समायोजित करने का प्रयास करें'
                  }
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Selected Crop Details (if any) */}
        {selectedCrop && (
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4">
              {language === 'en' ? 'Selected Crop Details' : 'चयनित फसल विवरण'}
            </h2>
            <div className="bg-white/10 rounded-lg p-4">
              <h3 className="text-xl font-semibold mb-2">{selectedCrop.name[language]}</h3>
              <p className="opacity-90 mb-4">{selectedCrop.description[language]}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>{language === 'en' ? 'Temperature:' : 'तापमान:'}</strong> {selectedCrop.idealTemperature}
                </div>
                <div>
                  <strong>{language === 'en' ? 'Water Need:' : 'पानी की आवश्यकता:'}</strong> {selectedCrop.waterRequirement[language]}
                </div>
                <div>
                  <strong>{language === 'en' ? 'Expected Yield:' : 'अपेक्षित उत्पादन:'}</strong> {selectedCrop.yieldPerAcre}
                </div>
                <div>
                  <strong>{language === 'en' ? 'Best Season:' : 'सर्वोत्तम मौसम:'}</strong> {selectedCrop.seasons.map(s => s[language]).join(', ')}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CropSearchTab;