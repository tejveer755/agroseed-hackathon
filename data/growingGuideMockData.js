export const data =[
  {
    id: 'rice',
    icon: '🌾',
    cropName: { en: 'Rice', hi: 'चावल' },
    duration: { en: '120-150 days', hi: '120-150 दिन' },
    difficulty: { en: 'Moderate', hi: 'मध्यम' },
    season: { en: 'Kharif (June-November)', hi: 'खरीफ (जून-नवंबर)' },
    waterRequirement: { en: '1500-2000 mm', hi: '1500-2000 मिमी' },
    soilType: { en: 'Clay loam, pH 5.5-6.5', hi: 'चिकनी दोमट, pH 5.5-6.5' },
    expectedYield: { en: '4-6 tons/hectare', hi: '4-6 टन/हेक्टेयर' },
    marketPrice: { en: '₹2000-2500/quintal', hi: '₹2000-2500/क्विंटल' },
    investmentRequired: { en: '₹40,000-50,000/hectare', hi: '₹40,000-50,000/हेक्टेयर' },
    profitMargin: { en: '40-60%', hi: '40-60%' },
    steps: [
      {
        stepNumber: 1,
        icon: '🏞️',
        title: { en: 'Land Preparation', hi: 'भूमि तैयारी' },
        description: { en: 'Prepare the field by plowing 2-3 times. Level the field and create bunds for water retention. Apply farmyard manure 15 days before transplanting.', hi: 'खेत को 2-3 बार जुताई करके तैयार करें। खेत को समतल करें और पानी रोकने के लिए मेड़ बनाएं। रोपाई से 15 दिन पहले गोबर की खाद डालें।' },
        duration: { en: '7-10 days', hi: '7-10 दिन' },
        season: { en: 'May-June', hi: 'मई-जून' },
        cost: { en: '₹8,000-10,000', hi: '₹8,000-10,000' }
      },
      {
        stepNumber: 2,
        icon: '🌱',
        title: { en: 'Seed Selection & Nursery', hi: 'बीज चयन और नर्सरी' },
        description: { en: 'Select high-yielding variety seeds. Prepare nursery beds and sow seeds. Maintain proper water level in nursery for 25-30 days.', hi: 'अधिक उत्पादन देने वाली किस्म के बीज चुनें। नर्सरी की क्यारियां तैयार करें और बीज बोएं। 25-30 दिनों तक नर्सरी में उचित पानी का स्तर बनाए रखें।' },
        duration: { en: '25-30 days', hi: '25-30 दिन' },
        season: { en: 'May-June', hi: 'मई-जून' },
        cost: { en: '₹3,000-4,000', hi: '₹3,000-4,000' }
      },
      {
        stepNumber: 3,
        icon: '🌿',
        title: { en: 'Transplanting', hi: 'रोपाई' },
        description: { en: 'Transplant 25-30 day old seedlings with 20x15 cm spacing. Plant 2-3 seedlings per hill. Maintain 2-3 cm water level.', hi: '25-30 दिन पुराने पौधों को 20x15 सेमी की दूरी पर रोपें। प्रत्येक स्थान पर 2-3 पौधे लगाएं। 2-3 सेमी पानी का स्तर बनाए रखें।' },
        duration: { en: '5-7 days', hi: '5-7 दिन' },
        season: { en: 'June-July', hi: 'जून-जुलाई' },
        cost: { en: '₹5,000-6,000', hi: '₹5,000-6,000' }
      },
      {
        stepNumber: 4,
        icon: '🌾',
        title: { en: 'Harvesting', hi: 'कटाई' },
        description: { en: 'Harvest the crop when grains in the panicle are 80-85% mature. Drain the field 15 days before harvesting.', hi: 'जब बाली में 80-85% दाने पक जाएं तो फसल की कटाई करें। कटाई से 15 दिन पहले खेत से पानी निकाल दें।' },
        duration: { en: '7-10 days', hi: '7-10 दिन' },
        season: { en: 'October-November', hi: 'अक्टूबर-नवंबर' },
        cost: { en: '₹6,000-8,000', hi: '₹6,000-8,000' }
      }
    ],
    tips: [
      {
        category: { en: 'Water Management', hi: 'जल प्रबंधन' },
        tip: { en: 'Maintain 2-3 cm water level during vegetative stage and 5-7 cm during reproductive stage', hi: 'वानस्पतिक अवस्था में 2-3 सेमी और प्रजनन अवस्था में 5-7 सेमी पानी का स्तर रखें' },
        icon: '💧'
      },
      {
        category: { en: 'Fertilizer', hi: 'उर्वरक' },
        tip: { en: 'Apply Urea in 3 splits: 50% at transplanting, 25% at tillering, 25% at panicle initiation', hi: 'यूरिया को 3 बार में दें: 50% रोपाई के समय, 25% कल्ले फूटते समय, 25% बाली निकलते समय' },
        icon: '🧪'
      }
    ],
    commonIssues: [
      {
        issue: { en: 'Brown Spot Disease', hi: 'ब्राउन स्पॉट रोग' },
        symptoms: { en: 'Brown spots on leaves', hi: 'पत्तियों पर भूरे धब्बे' },
        solution: { en: 'Spray Mancozeb 2g/liter', hi: 'मैंकोज़ेब 2 ग्राम/लीटर का छिड़काव करें' },
        icon: '🦠'
      },
      {
        issue: { en: 'Stem Borer', hi: 'तना छेदक' },
        symptoms: { en: 'Dead heart in vegetative stage, white earheads in reproductive stage', hi: 'वानस्पतिक अवस्था में मृत कली, प्रजनन अवस्था में सफेद बाली' },
        solution: { en: 'Apply Fipronil granules in soil', hi: 'मिट्टी में फिप्रोनिल दाने डालें' },
        icon: '🐛'
      }
    ]
  },
  {
    id: 'wheat',
    icon: '🌾',
    cropName: { en: 'Wheat', hi: 'गेहूं' },
    duration: { en: '120-140 days', hi: '120-140 दिन' },
    difficulty: { en: 'Easy', hi: 'आसान' },
    season: { en: 'Rabi (November-April)', hi: 'रबी (नवंबर-अप्रैल)' },
    waterRequirement: { en: '300-400 mm', hi: '300-400 मिमी' },
    soilType: { en: 'Loamy soil, pH 6.0-7.5', hi: 'दोमट मिट्टी, pH 6.0-7.5' },
    expectedYield: { en: '3-5 tons/hectare', hi: '3-5 टन/हेक्टेयर' },
    marketPrice: { en: '₹2100-2400/quintal', hi: '₹2100-2400/क्विंटल' },
    investmentRequired: { en: '₹25,000-30,000/hectare', hi: '₹25,000-30,000/हेक्टेयर' },
    profitMargin: { en: '50-70%', hi: '50-70%' },
    steps: [
      {
        stepNumber: 1,
        icon: '🚜',
        title: { en: 'Field Preparation', hi: 'खेत की तैयारी' },
        description: { en: 'Deep plowing followed by 2-3 harrowings. Apply FYM and level the field properly for uniform seed germination.', hi: 'गहरी जुताई के बाद 2-3 बार हैरो चलाएं। गोबर की खाद डालकर खेत को समतल करें।' },
        duration: { en: '5-7 days', hi: '5-7 दिन' },
        season: { en: 'October-November', hi: 'अक्टूबर-नवंबर' },
        cost: { en: '₹4,000-5,000', hi: '₹4,000-5,000' }
      },
      {
        stepNumber: 2,
        icon: '🌱',
        title: { en: 'Sowing', hi: 'बुवाई' },
        description: { en: 'Sow certified seeds using a seed drill for uniform depth and spacing. Treat seeds with fungicide before sowing.', hi: 'समान गहराई और दूरी के लिए सीड ड्रिल का उपयोग करके प्रमाणित बीज बोएं। बुवाई से पहले बीजों को फफूंदनाशक से उपचारित करें।' },
        duration: { en: '1-2 days', hi: '1-2 दिन' },
        season: { en: 'November', hi: 'नवंबर' },
        cost: { en: '₹3,000-4,000', hi: '₹3,000-4,000' }
      },
      {
        stepNumber: 3,
        icon: '💧',
        title: { en: 'Irrigation', hi: 'सिंचाई' },
        description: { en: 'Provide 4-6 irrigations at critical growth stages like Crown Root Initiation, Tillering, and Dough stage.', hi: 'क्राउन रूट इनिशिएशन, टिलरिंग और डफ स्टेज जैसी महत्वपूर्ण विकास अवस्थाओं में 4-6 सिंचाई प्रदान करें।' },
        duration: { en: 'Throughout season', hi: 'पूरे मौसम में' },
        season: { en: 'December-March', hi: 'दिसंबर-मार्च' },
        cost: { en: '₹5,000-7,000', hi: '₹5,000-7,000' }
      }
    ],
    tips: [
      {
        category: { en: 'Sowing Time', hi: 'बुवाई का समय' },
        tip: { en: 'Optimal sowing time is mid-November to early December', hi: 'इष्टतम बुवाई का समय नवंबर के मध्य से दिसंबर की शुरुआत तक है' },
        icon: '📅'
      },
      {
        category: { en: 'Weed Control', hi: 'खरपतवार नियंत्रण' },
        tip: { en: 'Apply a post-emergence herbicide like 2,4-D around 30-35 days after sowing.', hi: 'बुवाई के लगभग 30-35 दिनों के बाद 2,4-डी जैसे पोस्ट-इमरजेंस हर्बिसाइड का प्रयोग करें।' },
        icon: '🌿'
      }
    ],
    commonIssues: [
      {
        issue: { en: 'Yellow Rust', hi: 'पीला रतुआ' },
        symptoms: { en: 'Yellow pustules on leaves in linear stripes', hi: 'पत्तियों पर रैखिक धारियों में पीले दाने' },
        solution: { en: 'Spray Propiconazole 1ml/liter', hi: 'प्रोपीकोनाज़ोल 1 मिली/लीटर का छिड़काव करें' },
        icon: '🍂'
      }
    ]
  },
  {
    id: 'maize',
    icon: '🌽',
    cropName: { en: 'Maize', hi: 'मक्का' },
    duration: { en: '90-110 days', hi: '90-110 दिन' },
    difficulty: { en: 'Easy', hi: 'आसान' },
    season: { en: 'Kharif (June-Sep) & Rabi (Oct-Jan)', hi: 'खरीफ (जून-सितंबर) और रबी (अक्टूबर-जनवरी)' },
    waterRequirement: { en: '500-800 mm', hi: '500-800 मिमी' },
    soilType: { en: 'Well-drained loamy, pH 6.0-7.0', hi: 'अच्छी जल निकासी वाली दोमट, pH 6.0-7.0' },
    expectedYield: { en: '5-7 tons/hectare', hi: '5-7 टन/हेक्टेयर' },
    marketPrice: { en: '₹1800-2200/quintal', hi: '₹1800-2200/क्विंटल' },
    investmentRequired: { en: '₹30,000-35,000/hectare', hi: '₹30,000-35,000/हेक्टेयर' },
    profitMargin: { en: '40-60%', hi: '40-60%' },
    steps: [
      {
        stepNumber: 1,
        icon: '🚜',
        title: { en: 'Sowing', hi: 'बुवाई' },
        description: { en: 'Sow seeds at a spacing of 60x20 cm on ridges for better water management. Use a seed rate of 20 kg/hectare.', hi: 'बेहतर जल प्रबंधन के लिए 60x20 सेमी की दूरी पर मेड़ों पर बीज बोएं। 20 किग्रा/हेक्टेयर की बीज दर का उपयोग करें।' },
        duration: { en: '1-2 days', hi: '1-2 दिन' },
        season: { en: 'June or October', hi: 'जून या अक्टूबर' },
        cost: { en: '₹4,000-5,000', hi: '₹4,000-5,000' }
      },
      {
        stepNumber: 2,
        icon: '🌿',
        title: { en: 'Weed Management', hi: 'खरपतवार प्रबंधन' },
        description: { en: 'Keep the field weed-free for the first 45 days. Use pre-emergence herbicides like Atrazine.', hi: 'पहले 45 दिनों तक खेत को खरपतवार मुक्त रखें। एट्राज़िन जैसे प्री-इमरजेंस हर्बिसाइड का प्रयोग करें।' },
        duration: { en: 'Ongoing', hi: 'चल रहा है' },
        season: { en: 'First 45 days', hi: 'पहले 45 दिन' },
        cost: { en: '₹3,000-4,000', hi: '₹3,000-4,000' }
      },
      {
        stepNumber: 3,
        icon: '🌽',
        title: { en: 'Harvesting', hi: 'कटाई' },
        description: { en: 'Harvest when the outer husk turns brownish and the grains are hard. Dry the cobs before shelling.', hi: 'जब बाहरी भूसी भूरी हो जाए और दाने सख्त हो जाएं तो कटाई करें। छीलने से पहले भुट्टों को सुखा लें।' },
        duration: { en: '5-7 days', hi: '5-7 दिन' },
        season: { en: 'September or January', hi: 'सितंबर या जनवरी' },
        cost: { en: '₹5,000-6,000', hi: '₹5,000-6,000' }
      }
    ],
    tips: [
      {
        category: { en: 'Nutrient Management', hi: 'पोषक तत्व प्रबंधन' },
        tip: { en: 'Apply Nitrogen in splits: 1/3 as basal, 1/3 at knee-high stage, and 1/3 at tasseling stage.', hi: 'नाइट्रोजन को विभाजित करके डालें: 1/3 आधार पर, 1/3 घुटने की ऊंचाई पर, और 1/3 फूल आने पर।' },
        icon: '🧪'
      },
      {
        category: { en: 'Irrigation', hi: 'सिंचाई' },
        tip: { en: 'Irrigate at critical stages like tasseling and grain filling to avoid moisture stress.', hi: 'नमी के तनाव से बचने के लिए फूल आने और दाना भरने जैसी महत्वपूर्ण अवस्थाओं में सिंचाई करें।' },
        icon: '💧'
      }
    ],
    commonIssues: [
      {
        issue: { en: 'Fall Armyworm', hi: 'फॉल आर्मीवर्म' },
        symptoms: { en: 'Ragged holes on leaves, boreholes in whorl', hi: 'पत्तियों पर फटे हुए छेद, तने में छेद' },
        solution: { en: 'Spray Emamectin Benzoate 5 SG @ 0.4g/liter', hi: 'इमामेक्टिन बेंजोएट 5 SG @ 0.4 ग्राम/लीटर का छिड़काव करें' },
        icon: '🐛'
      }
    ]
  },
  {
    id: 'sugarcane',
    icon: '🎋',
    cropName: { en: 'Sugarcane', hi: 'गन्ना' },
    duration: { en: '12-18 months', hi: '12-18 महीने' },
    difficulty: { en: 'Hard', hi: 'कठिन' },
    season: { en: 'Perennial (Jan-Mar planting)', hi: 'बारहमासी (जनवरी-मार्च रोपण)' },
    waterRequirement: { en: '2000-3000 mm', hi: '2000-3000 मिमी' },
    soilType: { en: 'Deep loamy, pH 6.5-7.5', hi: 'गहरी दोमट, pH 6.5-7.5' },
    expectedYield: { en: '80-120 tons/hectare', hi: '80-120 टन/हेक्टेयर' },
    marketPrice: { en: '₹300-350/quintal', hi: '₹300-350/क्विंटल' },
    investmentRequired: { en: '₹80,000-1,00,000/hectare', hi: '₹80,000-1,00,000/हेक्टेयर' },
    profitMargin: { en: '60-80%', hi: '60-80%' },
    steps: [
      {
        stepNumber: 1,
        icon: '🎋',
        title: { en: 'Planting', hi: 'रोपण' },
        description: { en: 'Plant sugarcane setts (cuttings) in furrows at a spacing of 90-120 cm. Treat setts with fungicide before planting.', hi: '90-120 सेमी की दूरी पर खाइयों में गन्ने के टुकड़ों को रोपें। रोपण से पहले टुकड़ों को फफूंदनाशक से उपचारित करें।' },
        duration: { en: '10-15 days', hi: '10-15 दिन' },
        season: { en: 'January-March', hi: 'जनवरी-मार्च' },
        cost: { en: '₹20,000-25,000', hi: '₹20,000-25,000' }
      },
      {
        stepNumber: 2,
        icon: '⛰️',
        title: { en: 'Earthing Up', hi: 'मिट्टी चढ़ाना' },
        description: { en: 'Earthing up is done to provide support to the canes and prevent lodging. It is typically done in 2-3 stages.', hi: 'गन्ने को सहारा देने और गिरने से बचाने के लिए मिट्टी चढ़ाई जाती है। यह आमतौर पर 2-3 चरणों में किया जाता है।' },
        duration: { en: 'Ongoing', hi: 'चल रहा है' },
        season: { en: 'May-July', hi: 'मई-जुलाई' },
        cost: { en: '₹8,000-10,000', hi: '₹8,000-10,000' }
      },
      {
        stepNumber: 3,
        icon: '✂️',
        title: { en: 'Harvesting', hi: 'कटाई' },
        description: { en: 'Harvest the canes close to the ground level when they are fully mature. De-trash the canes before sending to the mill.', hi: 'जब गन्ने पूरी तरह से पक जाएं तो उन्हें जमीन के स्तर के करीब से काटें। मिल में भेजने से पहले गन्नों से पत्तियां हटा दें।' },
        duration: { en: '20-30 days', hi: '20-30 दिन' },
        season: { en: 'December-March', hi: 'दिसंबर-मार्च' },
        cost: { en: '₹15,000-20,000', hi: '₹15,000-20,000' }
      }
    ],
    tips: [
      {
        category: { en: 'Propping', hi: 'सहारा देना' },
        tip: { en: 'Tie the canes together using their own leaves (trash twisting) to prevent them from falling over (lodging).', hi: 'गन्ने को गिरने से बचाने के लिए उनकी अपनी पत्तियों से एक साथ बांधें।' },
        icon: '🎗️'
      },
      {
        category: { en: 'Ratooning', hi: 'पेड़ी प्रबंधन' },
        tip: { en: 'For the next crop (ratoon), shave the stubbles and fill the gaps for better yield.', hi: 'अगली फसल (पेड़ी) के लिए, ठूंठों को छीलें और बेहतर उपज के लिए खाली जगह भरें।' },
        icon: '🔄'
      }
    ],
    commonIssues: [
      {
        issue: { en: 'Red Rot', hi: 'लाल सड़न' },
        symptoms: { en: 'Reddening of internal tissues with sour smell, drying of canes', hi: 'खट्टी गंध के साथ आंतरिक ऊतकों का लाल होना, गन्ने का सूखना' },
        solution: { en: 'Use disease-free setts, practice crop rotation, remove and destroy affected clumps.', hi: 'रोग मुक्त टुकड़ों का उपयोग करें, फसल चक्र अपनाएं, प्रभावित गुच्छों को हटाकर नष्ट कर दें।' },
        icon: '🔴'
      }
    ]
  },
  {
    id: 'cotton',
    icon: '⚪',
    cropName: { en: 'Cotton', hi: 'कपास' },
    duration: { en: '180-200 days', hi: '180-200 दिन' },
    difficulty: { en: 'Hard', hi: 'कठिन' },
    season: { en: 'Kharif (April-June)', hi: 'खरीफ (अप्रैल-जून)' },
    waterRequirement: { en: '700-1200 mm', hi: '700-1200 मिमी' },
    soilType: { en: 'Deep black soil, pH 6.0-8.0', hi: 'गहरी काली मिट्टी, pH 6.0-8.0' },
    expectedYield: { en: '1.5-2.5 tons/hectare', hi: '1.5-2.5 टन/हेक्टेयर' },
    marketPrice: { en: '₹6000-7000/quintal', hi: '₹6000-7000/क्विंटल' },
    investmentRequired: { en: '₹60,000-70,000/hectare', hi: '₹60,000-70,000/हेक्टेयर' },
    profitMargin: { en: '30-50%', hi: '30-50%' },
    steps: [
      {
        stepNumber: 1,
        icon: '🌱',
        title: { en: 'Sowing', hi: 'बुवाई' },
        description: { en: 'Sow delinted seeds at proper spacing (e.g., 90x60 cm for hybrids). Timely sowing is crucial for good yield.', hi: 'उचित दूरी पर (जैसे, हाइब्रिड के लिए 90x60 सेमी) लिंट-रहित बीज बोएं। अच्छी उपज के लिए समय पर बुवाई महत्वपूर्ण है।' },
        duration: { en: '2-3 days', hi: '2-3 दिन' },
        season: { en: 'May-June', hi: 'मई-जून' },
        cost: { en: '₹7,000-9,000', hi: '₹7,000-9,000' }
      },
      {
        stepNumber: 2,
        icon: '🐛',
        title: { en: 'Pest Management', hi: 'कीट प्रबंधन' },
        description: { en: 'Monitor for pests like Bollworms and sucking pests. Use pheromone traps and need-based insecticide sprays.', hi: 'बॉलवर्म और चूसने वाले कीटों जैसे कीटों की निगरानी करें। फेरोमोन ट्रैप और आवश्यकता-आधारित कीटनाशक स्प्रे का उपयोग करें।' },
        duration: { en: 'Ongoing', hi: 'चल रहा है' },
        season: { en: 'July-October', hi: 'जुलाई-अक्टूबर' },
        cost: { en: '₹15,000-20,000', hi: '₹15,000-20,000' }
      },
      {
        stepNumber: 3,
        icon: '🤲',
        title: { en: 'Picking', hi: 'चुनाई' },
        description: { en: 'Picking is done by hand in 3-4 intervals as the bolls mature and open. Pick in the morning to avoid moisture.', hi: 'जैसे ही टिंडे पकते और खुलते हैं, 3-4 अंतरालों में हाथ से चुनाई की जाती है। नमी से बचने के लिए सुबह में चुनें।' },
        duration: { en: '30-40 days', hi: '30-40 दिन' },
        season: { en: 'October-December', hi: 'अक्टूबर-दिसंबर' },
        cost: { en: '₹10,000-12,000', hi: '₹10,000-12,000' }
      }
    ],
    tips: [
      {
        category: { en: 'Square Formation', hi: 'फूल-कली बनना' },
        tip: { en: 'Spray plant growth regulators like Mepiquat Chloride to control excessive vegetative growth and promote square formation.', hi: 'अत्यधिक वानस्पतिक वृद्धि को नियंत्रित करने और फूल-कली बनने को बढ़ावा देने के लिए मेपिक्वैट क्लोराइड जैसे पादप विकास नियामकों का छिड़काव करें।' },
        icon: '✨'
      }
    ],
    commonIssues: [
      {
        issue: { en: 'Pink Bollworm', hi: 'गुलाबी सुंडी' },
        symptoms: { en: 'Rosette flowers, larvae inside bolls feeding on seeds', hi: 'गुलाब जैसे फूल, टिंडों के अंदर बीजों को खाते हुए लार्वा' },
        solution: { en: 'Use pheromone traps for monitoring, spray insecticides like Thiodicarb at ETL.', hi: 'निगरानी के लिए फेरोमोन ट्रैप का उपयोग करें, ETL पर थायोडिकार्ब जैसे कीटनाशकों का छिड़काव करें।' },
        icon: '🐛'
      }
    ]
  },
  {
    id: 'potato',
    icon: '🥔',
    cropName: { en: 'Potato', hi: 'आलू' },
    duration: { en: '90-120 days', hi: '90-120 दिन' },
    difficulty: { en: 'Moderate', hi: 'मध्यम' },
    season: { en: 'Rabi (October-November)', hi: 'रबी (अक्टूबर-नवंबर)' },
    waterRequirement: { en: '500-700 mm', hi: '500-700 मिमी' },
    soilType: { en: 'Sandy loam, pH 5.0-6.5', hi: 'रेतीली दोमट, pH 5.0-6.5' },
    expectedYield: { en: '20-30 tons/hectare', hi: '20-30 टन/हेक्टेयर' },
    marketPrice: { en: '₹1000-1500/quintal', hi: '₹1000-1500/क्विंटल' },
    investmentRequired: { en: '₹70,000-90,000/hectare', hi: '₹70,000-90,000/हेक्टेयर' },
    profitMargin: { en: '50-70%', hi: '50-70%' },
    steps: [
      {
        stepNumber: 1,
        icon: '🥔',
        title: { en: 'Seed Tuber Planting', hi: 'बीज कंद रोपण' },
        description: { en: 'Plant certified, disease-free seed tubers on ridges at a spacing of 50-60 cm between ridges and 15-20 cm between plants.', hi: 'मेड़ों पर 50-60 सेमी और पौधों के बीच 15-20 सेमी की दूरी पर प्रमाणित, रोग-मुक्त बीज कंद लगाएं।' },
        duration: { en: '4-5 days', hi: '4-5 दिन' },
        season: { en: 'October', hi: 'अक्टूबर' },
        cost: { en: '₹40,000-50,000 (Seed Cost)', hi: '₹40,000-50,000 (बीज लागत)' }
      },
      {
        stepNumber: 2,
        icon: '⛰️',
        title: { en: 'Earthing Up', hi: 'मिट्टी चढ़ाना' },
        description: { en: 'Perform earthing up 30-35 days after planting to cover the developing tubers and protect them from sunlight.', hi: 'विकासशील कंदों को ढकने और उन्हें धूप से बचाने के लिए रोपण के 30-35 दिन बाद मिट्टी चढ़ाएं।' },
        duration: { en: '2-3 days', hi: '2-3 दिन' },
        season: { en: 'November', hi: 'नवंबर' },
        cost: { en: '₹5,000-6,000', hi: '₹5,000-6,000' }
      },
      {
        stepNumber: 3,
        icon: '⛏️',
        title: { en: 'Harvesting (Dehaulming)', hi: 'कटाई (डीहौल्मिंग)' },
        description: { en: 'Cut the plant haulms (stems) about 10-15 days before harvesting to harden the tuber skin. Then, carefully dig out the tubers.', hi: 'कंद की त्वचा को सख्त करने के लिए कटाई से लगभग 10-15 दिन पहले पौधे के तनों को काट दें। फिर, कंदों को सावधानी से खोदें।' },
        duration: { en: '10-12 days', hi: '10-12 दिन' },
        season: { en: 'January-February', hi: 'जनवरी-फरवरी' },
        cost: { en: '₹8,000-10,000', hi: '₹8,000-10,000' }
      }
    ],
    tips: [
      {
        category: { en: 'Fertilizer', hi: 'उर्वरक' },
        tip: { en: 'Potato is a heavy feeder. Apply a full dose of Phosphorus and Potash as basal, and Nitrogen in splits.', hi: 'आलू एक भारी फीडर है। फास्फोरस और पोटाश की पूरी खुराक आधार के रूप में और नाइट्रोजन को विभाजित करके दें।' },
        icon: '🧪'
      }
    ],
    commonIssues: [
      {
        issue: { en: 'Late Blight', hi: 'पछेती झुलसा' },
        symptoms: { en: 'Water-soaked spots on leaves that turn brown/black. White fungal growth on the underside.', hi: 'पत्तियों पर पानी से भरे धब्बे जो भूरे/काले हो जाते हैं। नीचे की तरफ सफेद फंगल वृद्धि।' },
        solution: { en: 'Prophylactic spray of Mancozeb. In case of infection, spray Cymoxanil + Mancozeb.', hi: 'मैंकोजेब का रोगनिरोधी छिड़काव। संक्रमण की स्थिति में, साइमोक्सानिल + मैंकोजेब का छिड़काव करें।' },
        icon: '🍂'
      }
    ]
  },
  {
    id: 'tomato',
    icon: '🍅',
    cropName: { en: 'Tomato', hi: 'टमाटर' },
    duration: { en: '120-140 days', hi: '120-140 दिन' },
    difficulty: { en: 'Moderate', hi: 'मध्यम' },
    season: { en: 'Kharif & Rabi', hi: 'खरीफ और रबी' },
    waterRequirement: { en: '600-800 mm', hi: '600-800 मिमी' },
    soilType: { en: 'Loamy, pH 6.0-7.0', hi: 'दोमट, pH 6.0-7.0' },
    expectedYield: { en: '40-60 tons/hectare', hi: '40-60 टन/हेक्टेयर' },
    marketPrice: { en: '₹2000-4000/quintal', hi: '₹2000-4000/क्विंटल' },
    investmentRequired: { en: '₹80,000-1,20,000/hectare', hi: '₹80,000-1,20,000/हेक्टेयर' },
    profitMargin: { en: '50-100%', hi: '50-100%' },
    steps: [
      {
        stepNumber: 1,
        icon: '🌱',
        title: { en: 'Nursery & Transplanting', hi: 'नर्सरी और रोपाई' },
        description: { en: 'Raise seedlings in a nursery for 25-30 days. Transplant the healthy seedlings to the main field on raised beds.', hi: '25-30 दिनों के लिए एक नर्सरी में पौधे उगाएं। स्वस्थ पौधों को उठी हुई क्यारियों पर मुख्य खेत में रोपें।' },
        duration: { en: '30-35 days', hi: '30-35 दिन' },
        season: { en: 'June-July / Oct-Nov', hi: 'जून-जुलाई / अक्टूबर-नवंबर' },
        cost: { en: '₹10,000-12,000', hi: '₹10,000-12,000' }
      },
      {
        stepNumber: 2,
        icon: '🔱',
        title: { en: 'Staking & Pruning', hi: 'सहारा देना और छंटाई' },
        description: { en: 'Provide support to plants using bamboo stakes to improve air circulation and fruit quality. Prune side shoots.', hi: 'वायु परिसंचरण और फलों की गुणवत्ता में सुधार के लिए बांस के डंडों का उपयोग करके पौधों को सहारा दें। साइड शूट्स की छंटाई करें।' },
        duration: { en: 'Ongoing', hi: 'चल रहा है' },
        season: { en: 'After 30 days', hi: '30 दिनों के बाद' },
        cost: { en: '₹15,000-20,000', hi: '₹15,000-20,000' }
      },
      {
        stepNumber: 3,
        icon: '🍅',
        title: { en: 'Harvesting', hi: 'तुड़ाई' },
        description: { en: 'Start harvesting when fruits attain a uniform color. Harvest at regular intervals for better market prices.', hi: 'जब फल एक समान रंग के हो जाएं तो तुड़ाई शुरू करें। बेहतर बाजार कीमतों के लिए नियमित अंतराल पर तुड़ाई करें।' },
        duration: { en: '40-60 days', hi: '40-60 दिन' },
        season: { en: 'After 70-80 days', hi: '70-80 दिनों के बाद' },
        cost: { en: '₹12,000-15,000', hi: '₹12,000-15,000' }
      }
    ],
    tips: [
      {
        category: { en: 'Fruit Setting', hi: 'फल लगना' },
        tip: { en: 'Spray plant growth regulators like NAA at the flowering stage to improve fruit set.', hi: 'फल लगने में सुधार के लिए फूल आने की अवस्था में NAA जैसे पादप विकास नियामकों का छिड़काव करें।' },
        icon: '🌸'
      }
    ],
    commonIssues: [
      {
        issue: { en: 'Leaf Curl Virus', hi: 'पत्ती मरोड़ विषाणु' },
        symptoms: { en: 'Upward curling of leaves, yellowing, and stunted growth. Transmitted by whiteflies.', hi: 'पत्तियों का ऊपर की ओर मुड़ना, पीला पड़ना और रुका हुआ विकास। सफेद मक्खी द्वारा फैलता है।' },
        solution: { en: 'Control whitefly population by spraying insecticides like Imidacloprid. Remove and destroy infected plants.', hi: 'इमिडाक्लोप्रिड जैसे कीटनाशकों का छिड़काव करके सफेद मक्खी की आबादी को नियंत्रित करें। संक्रमित पौधों को हटाकर नष्ट कर दें।' },
        icon: '☣️'
      }
    ]
  }
];