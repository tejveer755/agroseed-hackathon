export const data =[
  {
    id: 1,
    name: { en: 'Rice', hi: 'चावल' },
    description: {
      en: 'Rice is a staple cereal grain that serves as a primary food source for over half of the world population.',
      hi: 'चावल एक मुख्य अनाज है जो दुनिया की आधी से अधिक आबादी का मुख्य भोजन है।'
    },
    idealTemperature: '20-35°C',
    waterRequirement: { en: 'High', hi: 'अधिक' },
    yieldPerAcre: '40-60 quintals',
    seasons: [{ en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Clay', hi: 'चिकनी मिट्टी' },
      { en: 'Loamy', hi: 'दोमट मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 2100, trend: 'up', change: 150 },
    profitability: 85,
    riskLevel: 'low',
    growthDuration: '120-150 days',
    diseases: ['Blast', 'Brown Spot', 'Bacterial Blight'],
    nutrients: { N: 'High', P: 'Medium', K: 'High' },
    aiScore: 92,
    sustainabilityScore: 78
  },
  {
    id: 2,
    name: { en: 'Wheat', hi: 'गेहूं' },
    description: {
      en: 'Wheat is one of the most important cereal crops, providing food for billions worldwide.',
      hi: 'गेहूं सबसे महत्वपूर्ण अनाज फसलों में से एक है, जो दुनिया भर में अरबों लोगों को भोजन प्रदान करती है।'
    },
    idealTemperature: '15-25°C',
    waterRequirement: { en: 'Medium', hi: 'मध्यम' },
    yieldPerAcre: '25-35 quintals',
    seasons: [{ en: 'Rabi', hi: 'रबी' }],
    soilTypes: [
      { en: 'Loamy', hi: 'दोमट मिट्टी' },
      { en: 'Clay', hi: 'चिकनी मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 2300, trend: 'up', change: 200 },
    profitability: 78,
    riskLevel: 'medium',
    growthDuration: '120-130 days',
    diseases: ['Rust', 'Smut', 'Bunt'],
    nutrients: { N: 'High', P: 'Medium', K: 'Medium' },
    aiScore: 88,
    sustainabilityScore: 82
  },
  {
    id: 3,
    name: { en: 'Sugarcane', hi: 'गन्ना' },
    description: {
      en: 'Sugarcane is a tropical crop that is the primary source of sugar production.',
      hi: 'गन्ना एक उष्णकटिबंधीय फसल है जो चीनी उत्पादन का प्राथमिक स्रोत है।'
    },
    idealTemperature: '26-32°C',
    waterRequirement: { en: 'High', hi: 'अधिक' },
    yieldPerAcre: '350-450 quintals',
    seasons: [{ en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Loamy', hi: 'दोमट मिट्टी' },
      { en: 'Black', hi: 'काली मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 3200, trend: 'stable', change: 0 },
    profitability: 90,
    riskLevel: 'low',
    growthDuration: '12-18 months',
    diseases: ['Red Rot', 'Smut', 'Wilt'],
    nutrients: { N: 'High', P: 'High', K: 'High' },
    aiScore: 95,
    sustainabilityScore: 65
  },
  {
    id: 4,
    name: { en: 'Cotton', hi: 'कपास' },
    description: {
      en: 'Cotton is a major cash crop used in textile production worldwide.',
      hi: 'कपास एक प्रमुख नकदी फसल है जिसका उपयोग दुनिया भर में कपड़ा उत्पादन में किया जाता है।'
    },
    idealTemperature: '21-32°C',
    waterRequirement: { en: 'Medium', hi: 'मध्यम' },
    yieldPerAcre: '15-20 quintals',
    seasons: [{ en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Black', hi: 'काली मिट्टी' },
      { en: 'Alluvial', hi: 'जलोढ़ मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 6800, trend: 'up', change: 300 },
    profitability: 72,
    riskLevel: 'high',
    growthDuration: '180-210 days',
    diseases: ['Bollworm', 'Wilt', 'Leaf Curl'],
    nutrients: { N: 'Medium', P: 'Medium', K: 'High' },
    aiScore: 76,
    sustainabilityScore: 58
  },
  {
    id: 5,
    name: { en: 'Maize', hi: 'मक्का' },
    description: {
      en: 'Maize, also known as corn, is a versatile crop used for food, feed, and industrial products.',
      hi: 'मक्का, जिसे भुट्टा भी कहा जाता है, एक बहुमुखी फसल है जिसका उपयोग भोजन, पशु चारा और औद्योगिक उत्पादों के लिए किया जाता है।'
    },
    idealTemperature: '21-27°C',
    waterRequirement: { en: 'Medium', hi: 'मध्यम' },
    yieldPerAcre: '20-30 quintals',
    seasons: [{ en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Alluvial', hi: 'जलोढ़ मिट्टी' },
      { en: 'Red', hi: 'लाल मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 1900, trend: 'stable', change: 50 },
    profitability: 80,
    riskLevel: 'medium',
    growthDuration: '90-110 days',
    diseases: ['Downy Mildew', 'Stalk Rot', 'Leaf Blight'],
    nutrients: { N: 'High', P: 'Medium', K: 'Medium' },
    aiScore: 85,
    sustainabilityScore: 75
  },
  {
    id: 6,
    name: { en: 'Mustard', hi: 'सरसों' },
    description: {
      en: 'Mustard is an oilseed crop widely cultivated for its edible oil and as a spice.',
      hi: 'सरसों एक तिलहन फसल है जिसकी खेती इसके खाद्य तेल और मसाले के रूप में व्यापक रूप से की जाती है।'
    },
    idealTemperature: '10-25°C',
    waterRequirement: { en: 'Low', hi: 'कम' },
    yieldPerAcre: '8-12 quintals',
    seasons: [{ en: 'Rabi', hi: 'रबी' }],
    soilTypes: [
      { en: 'Loamy', hi: 'दोमट मिट्टी' },
      { en: 'Sandy Loam', hi: 'रेतीली दोमट' }
    ],
    isPopular: true,
    marketPrice: { current: 5400, trend: 'down', change: -100 },
    profitability: 75,
    riskLevel: 'medium',
    growthDuration: '110-140 days',
    diseases: ['Alternaria Blight', 'White Rust', 'Downy Mildew'],
    nutrients: { N: 'Medium', P: 'Medium', K: 'Low' },
    aiScore: 82,
    sustainabilityScore: 85
  },
  {
    id: 7,
    name: { en: 'Soybean', hi: 'सोयाबीन' },
    description: {
      en: 'Soybean is a legume rich in protein and oil, used for food and animal feed.',
      hi: 'सोयाबीन प्रोटीन और तेल से भरपूर एक फली है, जिसका उपयोग भोजन और पशु आहार के लिए किया जाता है।'
    },
    idealTemperature: '25-30°C',
    waterRequirement: { en: 'Medium', hi: 'मध्यम' },
    yieldPerAcre: '10-15 quintals',
    seasons: [{ en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Loamy', hi: 'दोमट मिट्टी' },
      { en: 'Clay Loam', hi: 'चिकनी दोमट' }
    ],
    isPopular: true,
    marketPrice: { current: 4200, trend: 'up', change: 250 },
    profitability: 88,
    riskLevel: 'medium',
    growthDuration: '90-120 days',
    diseases: ['Yellow Mosaic Virus', 'Rust', 'Bacterial Pustule'],
    nutrients: { N: 'Low', P: 'High', K: 'Medium' },
    aiScore: 90,
    sustainabilityScore: 80
  },
  {
    id: 8,
    name: { en: 'Groundnut', hi: 'मूंगफली' },
    description: {
      en: 'Groundnut, or peanut, is a legume crop grown for its edible seeds and oil.',
      hi: 'मूंगफली एक फलीदार फसल है जो इसके खाद्य बीजों और तेल के लिए उगाई जाती है।'
    },
    idealTemperature: '25-35°C',
    waterRequirement: { en: 'Low', hi: 'कम' },
    yieldPerAcre: '12-18 quintals',
    seasons: [{ en: 'Kharif', hi: 'खरीफ' }, { en: 'Rabi', hi: 'रबी' }],
    soilTypes: [
      { en: 'Sandy', hi: 'रेतीली मिट्टी' },
      { en: 'Loamy', hi: 'दोमट मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 5800, trend: 'stable', change: 0 },
    profitability: 70,
    riskLevel: 'medium',
    growthDuration: '100-130 days',
    diseases: ['Tikka Disease', 'Rust', 'Collar Rot'],
    nutrients: { N: 'Low', P: 'Medium', K: 'Medium' },
    aiScore: 78,
    sustainabilityScore: 72
  },
  {
    id: 9,
    name: { en: 'Gram (Chickpea)', hi: 'चना' },
    description: {
      en: 'Gram, or chickpea, is a major pulse crop rich in protein.',
      hi: 'चना प्रोटीन से भरपूर एक प्रमुख दलहनी फसल है।'
    },
    idealTemperature: '15-25°C',
    waterRequirement: { en: 'Low', hi: 'कम' },
    yieldPerAcre: '8-10 quintals',
    seasons: [{ en: 'Rabi', hi: 'रबी' }],
    soilTypes: [
      { en: 'Light', hi: 'हल्की मिट्टी' },
      { en: 'Loamy', hi: 'दोमट मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 4800, trend: 'up', change: 100 },
    profitability: 81,
    riskLevel: 'low',
    growthDuration: '90-110 days',
    diseases: ['Wilt', 'Ascochyta Blight', 'Rust'],
    nutrients: { N: 'Low', P: 'Medium', K: 'Low' },
    aiScore: 84,
    sustainabilityScore: 88
  },
  {
    id: 10,
    name: { en: 'Potato', hi: 'आलू' },
    description: {
      en: 'Potato is a starchy tuber vegetable and one of the world\'s most important food crops.',
      hi: 'आलू एक स्टार्चयुक्त कंद वाली सब्जी है और दुनिया की सबसे महत्वपूर्ण खाद्य फसलों में से एक है।'
    },
    idealTemperature: '15-20°C',
    waterRequirement: { en: 'Medium', hi: 'मध्यम' },
    yieldPerAcre: '100-150 quintals',
    seasons: [{ en: 'Rabi', hi: 'रबी' }],
    soilTypes: [
      { en: 'Loamy', hi: 'दोमट मिट्टी' },
      { en: 'Sandy Loam', hi: 'रेतीली दोमट' }
    ],
    isPopular: true,
    marketPrice: { current: 1500, trend: 'down', change: -200 },
    profitability: 85,
    riskLevel: 'high',
    growthDuration: '90-120 days',
    diseases: ['Late Blight', 'Early Blight', 'Potato Scab'],
    nutrients: { N: 'High', P: 'High', K: 'High' },
    aiScore: 89,
    sustainabilityScore: 68
  },
  {
    id: 11,
    name: { en: 'Onion', hi: 'प्याज' },
    description: {
      en: 'Onion is a widely cultivated vegetable, known for its pungent flavor.',
      hi: 'प्याज एक व्यापक रूप से खेती की जाने वाली सब्जी है, जो अपने तीखे स्वाद के लिए जानी जाती है।'
    },
    idealTemperature: '13-24°C',
    waterRequirement: { en: 'Medium', hi: 'मध्यम' },
    yieldPerAcre: '80-120 quintals',
    seasons: [{ en: 'Rabi', hi: 'रबी' }, { en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Loamy', hi: 'दोमट मिट्टी' },
      { en: 'Alluvial', hi: 'जलोढ़ मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 2500, trend: 'up', change: 400 },
    profitability: 76,
    riskLevel: 'high',
    growthDuration: '120-150 days',
    diseases: ['Purple Blotch', 'Downy Mildew', 'Basal Rot'],
    nutrients: { N: 'Medium', P: 'High', K: 'High' },
    aiScore: 80,
    sustainabilityScore: 70
  },
  {
    id: 12,
    name: { en: 'Tomato', hi: 'टमाटर' },
    description: {
      en: 'Tomato is a popular fruit, typically eaten as a vegetable, and used in cuisines worldwide.',
      hi: 'टमाटर एक लोकप्रिय फल है, जिसे आमतौर पर सब्जी के रूप में खाया जाता है, और दुनिया भर के व्यंजनों में उपयोग किया जाता है।'
    },
    idealTemperature: '21-29°C',
    waterRequirement: { en: 'High', hi: 'अधिक' },
    yieldPerAcre: '150-200 quintals',
    seasons: [{ en: 'Rabi', hi: 'रबी' }, { en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Sandy Loam', hi: 'रेतीली दोमट' },
      { en: 'Red', hi: 'लाल मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 3000, trend: 'up', change: 500 },
    profitability: 79,
    riskLevel: 'high',
    growthDuration: '90-140 days',
    diseases: ['Early Blight', 'Late Blight', 'Leaf Curl Virus'],
    nutrients: { N: 'Medium', P: 'High', K: 'High' },
    aiScore: 83,
    sustainabilityScore: 67
  },
  {
    id: 13,
    name: { en: 'Bajra (Pearl Millet)', hi: 'बाजरा' },
    description: {
      en: 'Bajra is a drought-tolerant millet crop, a staple food in arid and semi-arid regions.',
      hi: 'बाजरा एक सूखा-सहिष्णु बाजरा फसल है, जो शुष्क और अर्ध-शुष्क क्षेत्रों में एक मुख्य भोजन है।'
    },
    idealTemperature: '25-35°C',
    waterRequirement: { en: 'Low', hi: 'कम' },
    yieldPerAcre: '10-12 quintals',
    seasons: [{ en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Sandy', hi: 'रेतीली मिट्टी' },
      { en: 'Light', hi: 'हल्की मिट्टी' }
    ],
    isPopular: false,
    marketPrice: { current: 2050, trend: 'stable', change: 20 },
    profitability: 65,
    riskLevel: 'low',
    growthDuration: '75-90 days',
    diseases: ['Downy Mildew', 'Ergot', 'Smut'],
    nutrients: { N: 'Low', P: 'Low', K: 'Low' },
    aiScore: 75,
    sustainabilityScore: 92
  },
  {
    id: 14,
    name: { en: 'Jowar (Sorghum)', hi: 'ज्वार' },
    description: {
      en: 'Jowar is a major food and fodder crop, known for its high drought resistance.',
      hi: 'ज्वार एक प्रमुख खाद्य और चारा फसल है, जो अपनी उच्च सूखा प्रतिरोध के लिए जानी जाती है।'
    },
    idealTemperature: '26-30°C',
    waterRequirement: { en: 'Low', hi: 'कम' },
    yieldPerAcre: '15-20 quintals (grain)',
    seasons: [{ en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Black', hi: 'काली मिट्टी' },
      { en: 'Loamy', hi: 'दोमट मिट्टी' }
    ],
    isPopular: false,
    marketPrice: { current: 2800, trend: 'stable', change: 0 },
    profitability: 68,
    riskLevel: 'low',
    growthDuration: '100-120 days',
    diseases: ['Grain Smut', 'Downy Mildew', 'Anthracnose'],
    nutrients: { N: 'Medium', P: 'Low', K: 'Low' },
    aiScore: 77,
    sustainabilityScore: 90
  },
  {
    id: 15,
    name: { en: 'Barley', hi: 'जौ' },
    description: {
      en: 'Barley is a cereal grain used for animal fodder, malting, and as a health food.',
      hi: 'जौ एक अनाज है जिसका उपयोग पशुओं के चारे, माल्टिंग और स्वास्थ्य भोजन के रूप में किया जाता है।'
    },
    idealTemperature: '12-20°C',
    waterRequirement: { en: 'Low', hi: 'कम' },
    yieldPerAcre: '15-20 quintals',
    seasons: [{ en: 'Rabi', hi: 'रबी' }],
    soilTypes: [
      { en: 'Loamy', hi: 'दोमट मिट्टी' },
      { en: 'Light Clay', hi: 'हल्की चिकनी मिट्टी' }
    ],
    isPopular: false,
    marketPrice: { current: 1800, trend: 'down', change: -50 },
    profitability: 60,
    riskLevel: 'low',
    growthDuration: '110-120 days',
    diseases: ['Loose Smut', 'Covered Smut', 'Rust'],
    nutrients: { N: 'Medium', P: 'Medium', K: 'Low' },
    aiScore: 72,
    sustainabilityScore: 84
  },
  {
    id: 16,
    name: { en: 'Sunflower', hi: 'सूरजमुखी' },
    description: {
      en: 'Sunflower is an oilseed crop cultivated for its high-quality edible oil.',
      hi: 'सूरजमुखी एक तिलहन फसल है जिसकी खेती इसके उच्च गुणवत्ता वाले खाद्य तेल के लिए की जाती है।'
    },
    idealTemperature: '20-25°C',
    waterRequirement: { en: 'Medium', hi: 'मध्यम' },
    yieldPerAcre: '8-10 quintals',
    seasons: [{ en: 'Rabi', hi: 'रबी' }, { en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Black', hi: 'काली मिट्टी' },
      { en: 'Alluvial', hi: 'जलोढ़ मिट्टी' }
    ],
    isPopular: false,
    marketPrice: { current: 5200, trend: 'up', change: 150 },
    profitability: 73,
    riskLevel: 'medium',
    growthDuration: '90-100 days',
    diseases: ['Downy Mildew', 'Rust', 'Sclerotinia Wilt'],
    nutrients: { N: 'Medium', P: 'High', K: 'Medium' },
    aiScore: 79,
    sustainabilityScore: 76
  },
  {
    id: 17,
    name: { en: 'Jute', hi: 'जूट' },
    description: {
      en: 'Jute is a natural fiber crop, known as the "Golden Fibre," used for making sacks and ropes.',
      hi: 'जूट एक प्राकृतिक फाइबर फसल है, जिसे "गोल्डन फाइबर" के रूप में जाना जाता है, जिसका उपयोग बोरे और रस्सियाँ बनाने के लिए किया जाता है।'
    },
    idealTemperature: '24-35°C',
    waterRequirement: { en: 'High', hi: 'अधिक' },
    yieldPerAcre: '10-15 quintals (fibre)',
    seasons: [{ en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Alluvial', hi: 'जलोढ़ मिट्टी' },
      { en: 'Loamy', hi: 'दोमट मिट्टी' }
    ],
    isPopular: false,
    marketPrice: { current: 5500, trend: 'stable', change: 0 },
    profitability: 65,
    riskLevel: 'medium',
    growthDuration: '120-150 days',
    diseases: ['Stem Rot', 'Anthracnose', 'Root Rot'],
    nutrients: { N: 'High', P: 'Low', K: 'Medium' },
    aiScore: 70,
    sustainabilityScore: 85
  },
  {
    id: 18,
    name: { en: 'Tea', hi: 'चाय' },
    description: {
      en: 'Tea is an aromatic beverage prepared from the leaves of Camellia sinensis, a major plantation crop.',
      hi: 'चाय कैमेलिया साइनेंसिस की पत्तियों से तैयार किया जाने वाला एक सुगंधित पेय है, जो एक प्रमुख वृक्षारोपण फसल है।'
    },
    idealTemperature: '20-30°C',
    waterRequirement: { en: 'High', hi: 'अधिक' },
    yieldPerAcre: '8-12 quintals (made tea)',
    seasons: [{ en: 'Perennial', hi: 'बारहमासी' }],
    soilTypes: [
      { en: 'Loamy', hi: 'दोमट मिट्टी' },
      { en: 'Forest Soil', hi: 'वन मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 15000, trend: 'up', change: 500 },
    profitability: 88,
    riskLevel: 'medium',
    growthDuration: '3-5 years to mature',
    diseases: ['Blister Blight', 'Red Rust', 'Black Rot'],
    nutrients: { N: 'High', P: 'Medium', K: 'High' },
    aiScore: 91,
    sustainabilityScore: 60
  },
  {
    id: 19,
    name: { en: 'Coffee', hi: 'कॉफ़ी' },
    description: {
      en: 'Coffee is a brewed drink from roasted coffee beans, a major global commodity.',
      hi: 'कॉफी भुनी हुई कॉफी बीन्स से बना एक पेय है, जो एक प्रमुख वैश्विक वस्तु है।'
    },
    idealTemperature: '15-28°C',
    waterRequirement: { en: 'High', hi: 'अधिक' },
    yieldPerAcre: '4-6 quintals (clean coffee)',
    seasons: [{ en: 'Perennial', hi: 'बारहमासी' }],
    soilTypes: [
      { en: 'Laterite', hi: 'लैटेराइट मिट्टी' },
      { en: 'Loamy', hi: 'दोमट मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 20000, trend: 'stable', change: -100 },
    profitability: 86,
    riskLevel: 'high',
    growthDuration: '4-5 years to mature',
    diseases: ['Coffee Leaf Rust', 'Berry Borer', 'White Stem Borer'],
    nutrients: { N: 'High', P: 'Medium', K: 'High' },
    aiScore: 87,
    sustainabilityScore: 55
  },
  {
    id: 20,
    name: { en: 'Turmeric', hi: 'हल्दी' },
    description: {
      en: 'Turmeric is a flowering plant, the rhizomes of which are used in cooking and traditional medicine.',
      hi: 'हल्दी एक फूल वाला पौधा है, जिसके प्रकंदों का उपयोग खाना पकाने और पारंपरिक चिकित्सा में किया जाता है।'
    },
    idealTemperature: '20-30°C',
    waterRequirement: { en: 'Medium', hi: 'मध्यम' },
    yieldPerAcre: '80-100 quintals (fresh rhizomes)',
    seasons: [{ en: 'Kharif', hi: 'खरीफ' }],
    soilTypes: [
      { en: 'Loamy', hi: 'दोमट मिट्टी' },
      { en: 'Sandy Loam', hi: 'रेतीली दोमट' }
    ],
    isPopular: true,
    marketPrice: { current: 8000, trend: 'up', change: 600 },
    profitability: 82,
    riskLevel: 'low',
    growthDuration: '7-9 months',
    diseases: ['Leaf Blotch', 'Rhizome Rot', 'Leaf Spot'],
    nutrients: { N: 'Medium', P: 'Medium', K: 'High' },
    aiScore: 86,
    sustainabilityScore: 78
  },
  {
    id: 21,
    name: { en: 'Lentil (Masur)', hi: 'मसूर' },
    description: {
      en: 'Lentil is a pulse crop known for its lens-shaped seeds and is a staple in many diets.',
      hi: 'मसूर एक दलहनी फसल है जो अपने लेंस के आकार के बीजों के लिए जानी जाती है और कई आहारों में मुख्य है।'
    },
    idealTemperature: '18-30°C',
    waterRequirement: { en: 'Low', hi: 'कम' },
    yieldPerAcre: '6-8 quintals',
    seasons: [{ en: 'Rabi', hi: 'रबी' }],
    soilTypes: [
      { en: 'Alluvial', hi: 'जलोढ़ मिट्टी' },
      { en: 'Light', hi: 'हल्की मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 6200, trend: 'stable', change: 50 },
    profitability: 77,
    riskLevel: 'low',
    growthDuration: '100-120 days',
    diseases: ['Wilt', 'Rust', 'Ascochyta Blight'],
    nutrients: { N: 'Low', P: 'Medium', K: 'Low' },
    aiScore: 81,
    sustainabilityScore: 89
  },
  {
    id: 22,
    name: { en: 'Mango', hi: 'आम' },
    description: {
      en: 'Mango, the "King of Fruits," is a tropical stone fruit cherished for its sweet taste.',
      hi: 'आम, "फलों का राजा", एक उष्णकटिबंधीय फल है जो अपने मीठे स्वाद के लिए पसंद किया जाता है।'
    },
    idealTemperature: '24-30°C',
    waterRequirement: { en: 'Medium', hi: 'मध्यम' },
    yieldPerAcre: '30-40 quintals',
    seasons: [{ en: 'Perennial', hi: 'बारहमासी' }],
    soilTypes: [
      { en: 'Alluvial', hi: 'जलोढ़ मिट्टी' },
      { en: 'Laterite', hi: 'लैटेराइट मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 7000, trend: 'up', change: 1000 },
    profitability: 92,
    riskLevel: 'high',
    growthDuration: '5-8 years to fruit',
    diseases: ['Anthracnose', 'Powdery Mildew', 'Mango Malformation'],
    nutrients: { N: 'Medium', P: 'Low', K: 'Medium' },
    aiScore: 94,
    sustainabilityScore: 62
  },
  {
    id: 23,
    name: { en: 'Banana', hi: 'केला' },
    description: {
      en: 'Banana is an elongated, edible fruit, botanically a berry, produced by several kinds of large herbaceous flowering plants.',
      hi: 'केला एक लंबा, खाद्य फल है, जो वानस्पतिक रूप से एक बेरी है, जिसे कई प्रकार के बड़े शाकीय पुष्पीय पौधों द्वारा उत्पादित किया जाता है।'
    },
    idealTemperature: '25-30°C',
    waterRequirement: { en: 'High', hi: 'अधिक' },
    yieldPerAcre: '200-250 quintals',
    seasons: [{ en: 'Perennial', hi: 'बारहमासी' }],
    soilTypes: [
      { en: 'Loamy', hi: 'दोमट मिट्टी' },
      { en: 'Volcanic', hi: 'ज्वालामुखीय मिट्टी' }
    ],
    isPopular: true,
    marketPrice: { current: 1800, trend: 'stable', change: -50 },
    profitability: 89,
    riskLevel: 'medium',
    growthDuration: '9-12 months',
    diseases: ['Panama Wilt', 'Sigatoka Leaf Spot', 'Bunchy Top Virus'],
    nutrients: { N: 'High', P: 'Medium', K: 'High' },
    aiScore: 93,
    sustainabilityScore: 71
  },
  {
    id: 24,
    name: { en: 'Safflower', hi: 'कुसुम' },
    description: {
      en: 'Safflower is a thistle-like annual plant grown for its vegetable oil and as a birdseed.',
      hi: 'कुसुम एक थीस्ल जैसा वार्षिक पौधा है जिसे इसके वनस्पति तेल और पक्षियों के चारे के रूप में उगाया जाता है।'
    },
    idealTemperature: '15-25°C',
    waterRequirement: { en: 'Low', hi: 'कम' },
    yieldPerAcre: '6-9 quintals',
    seasons: [{ en: 'Rabi', hi: 'रबी' }],
    soilTypes: [
      { en: 'Black', hi: 'काली मिट्टी' },
      { en: 'Medium', hi: 'मध्यम मिट्टी' }
    ],
    isPopular: false,
    marketPrice: { current: 5300, trend: 'down', change: -150 },
    profitability: 62,
    riskLevel: 'low',
    growthDuration: '120-160 days',
    diseases: ['Alternaria Leaf Spot', 'Rust', 'Wilt'],
    nutrients: { N: 'Low', P: 'Medium', K: 'Low' },
    aiScore: 68,
    sustainabilityScore: 86
  }
];