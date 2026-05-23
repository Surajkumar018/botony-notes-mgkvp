import { Unit } from '../types';

const unit4: Unit = {
  id: 4,
  title: 'UNIT-IV: Greenhouse Cultivation & Hydroponics',
  hindiTitle: 'इकाई-IV: ग्रीनहाउस खेती एवं हाइड्रोपोनिक्स',
  keyPoints: [
    'Greenhouse = नियंत्रित वातावरण में पौधों की खेती',
    'Hydroponics = बिना मिट्टी के पानी में पौधे उगाना',
    'Commercial greenhouse crops = Rose, Gladiolus',
    'Hydroponic crops = Tomato, Cucumber, Exotic leafy vegetables',
    'Greenhouse में temperature, humidity, light नियंत्रित होती है',
    'Hydroponics में NFT, DWC, Drip system प्रयोग होते हैं',
    'Aeroponic = जड़ों पर nutrient mist spray करना',
  ],
  definitions: [
    {
      term: 'Greenhouse (ग्रीनहाउस)',
      definition: 'एक नियंत्रित संरचना जिसमें कांच या पॉलीथिन की छत होती है, जहाँ तापमान, आर्द्रता और प्रकाश को नियंत्रित करके पौधों की खेती की जाती है।',
    },
    {
      term: 'Hydroponics (हाइड्रोपोनिक्स)',
      definition: 'बिना मिट्टी के, पोषक तत्वों से भरपूर जलीय घोल में पौधे उगाने की विधि। ग्रीक शब्द Hydro (पानी) + Ponos (कार्य) से बना।',
    },
    {
      term: 'NFT (Nutrient Film Technique)',
      definition: 'Hydroponics की एक विधि जिसमें पोषक तत्वों की पतली परत (film) पौधों की जड़ों पर बहती रहती है।',
    },
    {
      term: 'DWC (Deep Water Culture)',
      definition: 'Hydroponics की वह विधि जिसमें पौधों की जड़ें सीधे nutrient solution में डूबी रहती हैं और oxygen bubbler द्वारा oxygen प्रदान की जाती है।',
    },
  ],
  topics: [
    {
      id: 'u4-t1',
      title: 'Greenhouse Cultivation',
      hindiTitle: 'ग्रीनहाउस खेती',
      important: true,
      content: `**Greenhouse Cultivation (ग्रीनहाउस खेती)**

**Greenhouse क्या है?**
यह एक ऐसी संरचना है जिसमें:
- कांच/polythene की दीवारें और छत
- नियंत्रित तापमान (15-25°C)
- नियंत्रित आर्द्रता (60-80%)
- Artificial lighting की सुविधा

**Greenhouse के प्रकार:**
1. **Glass house** - उच्च गुणवत्ता, महंगा
2. **Plastic/Poly house** - सस्ता, भारत में लोकप्रिय
3. **Net house** - केवल कीट नियंत्रण के लिए

**Greenhouse में नियंत्रित होने वाले कारक:**
- Temperature (तापमान)
- Relative Humidity (आपेक्षिक आर्द्रता)
- CO₂ concentration
- Light intensity (प्रकाश तीव्रता)
- Irrigation

**Commercial Greenhouse Cultivation of Rose (गुलाब):**

*Rosa hybrida* - Family: Rosaceae

**उगाने की विधि:**
1. Substrate: Cocopeat, Perlite, Rockwool
2. Temperature: 15-18°C (night), 22-25°C (day)
3. Humidity: 65-75%
4. Light: 16-18 hours
5. Irrigation: Drip system

**Rose varieties:** Samurai, Tineke, Cherry O, Grand Prix

**उत्पादन:** 180-250 flowers/m²/year

**Commercial Greenhouse Cultivation of Gladiolus (ग्लेडियोलस):**

*Gladiolus grandiflorus* - Family: Iridaceae

**उगाने की विधि:**
1. Corm planting (कॉर्म रोपण)
2. Temperature: 15-25°C
3. Spacing: 15×20 cm
4. Duration: 80-100 days

**महत्व:**
- Off-season flowers
- Export quality flowers
- Higher market price`,
    },
    {
      id: 'u4-t2',
      title: 'Hydroponics',
      hindiTitle: 'हाइड्रोपोनिक्स',
      important: true,
      content: `**Hydroponics (हाइड्रोपोनिक्स)**

**परिभाषा:** बिना मिट्टी के पोषक तत्वों से भरपूर जल में पौधे उगाना।

**Hydroponics के लाभ:**
✓ 90% कम पानी
✓ मिट्टी की जरूरत नहीं
✓ तेज वृद्धि (30-50% faster)
✓ साल भर उत्पादन
✓ कम कीड़े-मकोड़े
✓ Urban farming संभव

**Nutrient Solution में शामिल:**
- Macronutrients: N, P, K, Ca, Mg, S
- Micronutrients: Fe, Mn, Zn, Cu, B, Mo
- pH: 5.5-6.5

**Hydroponics विधियाँ:**

**1. NFT (Nutrient Film Technique):**
- पतली nutrient film बहती रहती है
- Lettuce, Herbs के लिए उत्तम

**2. DWC (Deep Water Culture):**
- जड़ें nutrient solution में डूबी
- Tomato, Cucumber के लिए

**3. Ebb and Flow (Flood and Drain):**
- Tank को भरना और खाली करना
- Flexibility अधिक

**4. Drip System:**
- Nutrient drops directly on roots
- Commercial scale पर लोकप्रिय

**5. Aeroponics:**
- जड़ों पर mist spray
- सबसे advanced method

**Hydroponic Tomato:**
- *Lycopersicon esculentum*
- Nutrient solution: pH 5.5-6.5, EC 2.5-3.5
- Temperature: 20-25°C
- Truss system of support

**Hydroponic Cucumber:**
- *Cucumis sativus*
- Dutch bucket system
- Temperature: 22-28°C

**Exotic Leafy Vegetables:**
- Lettuce (*Lactuca sativa*)
- Spinach (*Spinacia oleracea*)
- Basil (*Ocimum basilicum*)
- Kale, Swiss Chard`,
    },
  ],
  mcqs: [
    {
      question: 'Greenhouse cultivation of Rose किस family का पौधा है?',
      options: ['Liliaceae', 'Rosaceae', 'Asteraceae', 'Iridaceae'],
      answer: 1,
      explanation: 'Rose (Rosa hybrida) Rosaceae family का सदस्य है।',
    },
    {
      question: 'Gladiolus किस family का है?',
      options: ['Rosaceae', 'Liliaceae', 'Iridaceae', 'Amaryllidaceae'],
      answer: 2,
      explanation: 'Gladiolus grandiflorus Iridaceae family का सदस्य है।',
    },
    {
      question: 'Hydroponics में पौधे किसमें उगाए जाते हैं?',
      options: ['केवल मिट्टी में', 'Nutrient solution में', 'Sand में', 'केवल हवा में'],
      answer: 1,
      explanation: 'Hydroponics में पौधे बिना मिट्टी के nutrient solution में उगाए जाते हैं।',
    },
    {
      question: 'NFT का पूरा नाम है:',
      options: ['Natural Farming Technique', 'Nutrient Film Technique', 'Nitrogen Flow Technology', 'Net Farming Technology'],
      answer: 1,
      explanation: 'NFT = Nutrient Film Technique - hydroponic cultivation की एक विधि।',
    },
    {
      question: 'Hydroponics में pH कितनी रखी जाती है?',
      options: ['3.0-4.0', '5.5-6.5', '7.5-8.5', '9.0-10.0'],
      answer: 1,
      explanation: 'Hydroponics में optimal pH 5.5-6.5 रखी जाती है।',
    },
    {
      question: 'Commercial greenhouse में Rose का वार्षिक उत्पादन कितना होता है?',
      options: ['50-100 flowers/m²', '100-150 flowers/m²', '180-250 flowers/m²', '300-400 flowers/m²'],
      answer: 2,
      explanation: 'Commercial greenhouse में Rose का उत्पादन 180-250 flowers/m²/year होता है।',
    },
    {
      question: 'DWC में पौधों की जड़ें कहाँ रहती हैं?',
      options: ['Sand में', 'Mist में', 'Nutrient solution में डूबी', 'मिट्टी में'],
      answer: 2,
      explanation: 'DWC (Deep Water Culture) में जड़ें सीधे nutrient solution में डूबी रहती हैं।',
    },
    {
      question: 'Aeroponics में nutrient किस रूप में दिया जाता है?',
      options: ['Solution', 'Mist/Spray', 'Granules', 'Tablets'],
      answer: 1,
      explanation: 'Aeroponics में nutrient solution को mist के रूप में जड़ों पर spray किया जाता है।',
    },
  ],
  pyqs: [
    {
      year: '2023',
      question: 'Commercial greenhouse cultivation of Rose का विस्तृत वर्णन करें।',
      marks: 10,
      type: '10mark',
    },
    {
      year: '2022',
      question: 'Hydroponics क्या है? इसके लाभ और विभिन्न methods का वर्णन करें।',
      marks: 10,
      type: '10mark',
    },
    {
      year: '2023',
      question: 'Greenhouse cultivation और open field cultivation में अंतर बताइए।',
      marks: 5,
      type: '5mark',
    },
    {
      year: '2021',
      question: 'NFT और DWC में अंतर बताइए।',
      marks: 2,
      type: '2mark',
    },
    {
      year: '2022',
      question: 'Hydroponic tomato cultivation की विधि लिखिए।',
      marks: 5,
      type: '5mark',
    },
  ],
  shortNotes: [
    {
      title: 'Greenhouse Cultivation',
      content: 'Glass/Polythene से बनी नियंत्रित संरचना। Temperature (15-25°C), Humidity (60-80%), CO₂, Light नियंत्रित। Rose और Gladiolus की commercial cultivation। Off-season और export quality flowers।',
    },
    {
      title: 'Hydroponics',
      content: 'बिना मिट्टी के nutrient solution में खेती। Methods: NFT, DWC, Ebb & Flow, Drip, Aeroponics। 90% कम पानी। pH 5.5-6.5। Crops: Tomato, Cucumber, Lettuce, Spinach।',
    },
  ],
  longQuestions: [
    {
      question: 'Hydroponics क्या है? इसके विभिन्न methods और commercial crops का वर्णन करें।',
      marks: 10,
      answer: `**Hydroponics (हाइड्रोपोनिक्स)**

**परिभाषा:** बिना मिट्टी के nutrient solution में पौधे उगाने की विधि।

**Hydroponics Methods:**
1. NFT (Nutrient Film Technique) - पतली film में nutrients
2. DWC (Deep Water Culture) - जड़ें solution में डूबी
3. Ebb and Flow - flood and drain system
4. Drip System - drops directly on roots
5. Aeroponics - mist spray on roots

**Commercial Hydroponic Crops:**

1. Tomato (Lycopersicon esculentum)
   - pH: 5.5-6.5, EC: 2.5-3.5
   - Temperature: 20-25°C

2. Cucumber (Cucumis sativus)
   - Dutch bucket system
   - Temperature: 22-28°C

3. Exotic leafy vegetables:
   - Lettuce, Spinach, Basil, Kale

**लाभ:** 90% कम पानी, तेज वृद्धि, साल भर उत्पादन, urban farming`,
    },
  ],
  vivaQuestions: [
    'Hydroponics में कौन-कौन से methods हैं?',
    'NFT का पूरा नाम क्या है?',
    'Greenhouse में Rose की खेती कैसे होती है?',
    'Gladiolus का प्रवर्धन कैसे होता है?',
    'Aeroponics और Hydroponics में क्या अंतर है?',
    'DWC में oxygen कैसे मिलती है?',
    'Hydroponic solution का pH क्या होना चाहिए?',
  ],
  flashcards: [
    { front: 'Rose botanical name', back: 'Rosa hybrida (Rosaceae)' },
    { front: 'Gladiolus botanical name', back: 'Gladiolus grandiflorus (Iridaceae)' },
    { front: 'NFT का पूरा नाम', back: 'Nutrient Film Technique' },
    { front: 'DWC का पूरा नाम', back: 'Deep Water Culture' },
    { front: 'Hydroponic pH range', back: '5.5 - 6.5' },
    { front: 'Greenhouse में Rose उत्पादन', back: '180-250 flowers/m²/year' },
    { front: 'Hydroponics - water saving', back: '90% कम पानी उपयोग' },
    { front: 'Aeroponics method', back: 'जड़ों पर nutrient mist spray' },
  ],
  mnemonics: [
    {
      topic: 'Hydroponic methods',
      trick: 'NaDEAD',
      explanation: 'N=NFT, D=DWC, E=Ebb&Flow, A=Aeroponics, D=Drip System — "NaDEAD" - 5 methods याद',
    },
  ],
  tables: [
    {
      title: 'Greenhouse vs Open Field Cultivation',
      headers: ['Factor', 'Greenhouse', 'Open Field'],
      rows: [
        ['Temperature', 'नियंत्रित', 'अनियंत्रित'],
        ['Humidity', 'नियंत्रित', 'अनियंत्रित'],
        ['Season', 'साल भर', 'मौसमी'],
        ['Quality', 'Uniform', 'Variable'],
        ['Cost', 'अधिक', 'कम'],
        ['Pest control', 'आसान', 'कठिन'],
      ],
    },
  ],
};

export default unit4;
