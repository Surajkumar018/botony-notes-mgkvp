import { Unit } from '../types';

const unit2: Unit = {
  id: 2,
  title: 'UNIT-II: Cereals, Millets, Pseudocereals, Legumes, Spices & Beverages',
  hindiTitle: 'इकाई-II: अनाज, बाजरा, स्यूडोसीरियल, फलियाँ, मसाले एवं पेय पदार्थ',
  keyPoints: [
    'Cereals = घास कुल (Poaceae) के अनाज — गेहूं, चावल, मक्का',
    'Millets = कठोर जलवायु में उगने वाले छोटे अनाज — Jowar, Bajra, Ragi',
    'Pseudocereals = अनाज जैसी लेकिन घास कुल से नहीं — Buckwheat, Quinoa, Amaranth',
    'Legumes = Fabaceae कुल की फसलें — दालें, मूंगफली',
    'Spices = मसाले जो भोजन को स्वाद देते हैं',
    'Beverages = पेय पदार्थ — Tea, Coffee, Cocoa',
    'Rice = Oryza sativa, Family Poaceae',
    'Wheat = Triticum aestivum, Family Poaceae',
  ],
  definitions: [
    {
      term: 'Cereals (अनाज)',
      definition: 'Poaceae (घास) कुल के ऐसे पौधे जिनके बीज/दाने खाद्य पदार्थ के रूप में उपयोग किए जाते हैं। जैसे: गेहूं, चावल, मक्का।',
    },
    {
      term: 'Millets (बाजरा वर्ग)',
      definition: 'छोटे दाने वाले अनाज जो कम वर्षा और खराब मिट्टी में भी उग सकते हैं। जैसे: Jowar, Bajra, Ragi।',
    },
    {
      term: 'Pseudocereals (स्यूडोसीरियल)',
      definition: 'ऐसे पौधे जिनके बीज अनाज की तरह उपयोग होते हैं लेकिन ये Poaceae कुल के नहीं होते। जैसे: Buckwheat, Quinoa, Amaranth।',
    },
    {
      term: 'Legumes (फलियाँ)',
      definition: 'Fabaceae कुल के पौधे जिनमें protein-rich seeds होते हैं और ये nitrogen fixation करते हैं। जैसे: मटर, दाल, मूंगफली।',
    },
    {
      term: 'Spices (मसाले)',
      definition: 'पौधों के ऐसे भाग (बीज, छाल, जड़, पत्ती) जो भोजन में सुगंध, स्वाद और रंग के लिए उपयोग किए जाते हैं।',
    },
  ],
  botanicalNames: [
    { commonName: 'Wheat (गेहूं)', hindiName: 'गेहूं', botanicalName: 'Triticum aestivum', family: 'Poaceae', partUsed: 'Grain (दाना)', uses: 'Bread, Chapatti, Pasta' },
    { commonName: 'Rice (चावल)', hindiName: 'धान/चावल', botanicalName: 'Oryza sativa', family: 'Poaceae', partUsed: 'Grain (दाना)', uses: 'Cooked rice, Flour, Beer' },
    { commonName: 'Maize (मक्का)', hindiName: 'मकई/भुट्टा', botanicalName: 'Zea mays', family: 'Poaceae', partUsed: 'Grain', uses: 'Food, Corn oil, Animal feed' },
    { commonName: 'Jowar (ज्वार)', hindiName: 'ज्वार', botanicalName: 'Sorghum bicolor', family: 'Poaceae', partUsed: 'Grain', uses: 'Roti, Fodder, Biofuel' },
    { commonName: 'Bajra (बाजरा)', hindiName: 'बाजरा', botanicalName: 'Pennisetum glaucum', family: 'Poaceae', partUsed: 'Grain', uses: 'Roti, Porridge' },
    { commonName: 'Ragi (रागी)', hindiName: 'रागी/मड़ुआ', botanicalName: 'Eleusine coracana', family: 'Poaceae', partUsed: 'Grain', uses: 'Roti, Malt' },
    { commonName: 'Buckwheat (कुट्टू)', hindiName: 'कुट्टू', botanicalName: 'Fagopyrum esculentum', family: 'Polygonaceae', partUsed: 'Grain/Seed', uses: 'Flour, Fasting food' },
    { commonName: 'Quinoa', hindiName: 'क्विनोआ', botanicalName: 'Chenopodium quinoa', family: 'Amaranthaceae', partUsed: 'Seed', uses: 'Superfood, Salad' },
    { commonName: 'Amaranth (राजगिरा)', hindiName: 'राजगिरा/चौलाई', botanicalName: 'Amaranthus spp.', family: 'Amaranthaceae', partUsed: 'Grain/Leaf', uses: 'Flour, Vegetable' },
    { commonName: 'Soybean', hindiName: 'सोयाबीन', botanicalName: 'Glycine max', family: 'Fabaceae', partUsed: 'Seed', uses: 'Oil, Protein, Tofu' },
    { commonName: 'Groundnut (मूंगफली)', hindiName: 'मूंगफली', botanicalName: 'Arachis hypogaea', family: 'Fabaceae', partUsed: 'Seed', uses: 'Oil, Butter, Snack' },
    { commonName: 'Pea (मटर)', hindiName: 'मटर', botanicalName: 'Pisum sativum', family: 'Fabaceae', partUsed: 'Seed', uses: 'Vegetable, Protein source' },
    { commonName: 'Turmeric (हल्दी)', hindiName: 'हल्दी', botanicalName: 'Curcuma longa', family: 'Zingiberaceae', partUsed: 'Rhizome', uses: 'Spice, Medicine, Dye' },
    { commonName: 'Black Pepper (काली मिर्च)', hindiName: 'काली मिर्च', botanicalName: 'Piper nigrum', family: 'Piperaceae', partUsed: 'Fruit', uses: 'Spice, Preservative' },
    { commonName: 'Chilli (मिर्च)', hindiName: 'मिर्च', botanicalName: 'Capsicum annuum', family: 'Solanaceae', partUsed: 'Fruit', uses: 'Spice, Capsaicin source' },
    { commonName: 'Cardamom (इलायची)', hindiName: 'इलायची', botanicalName: 'Elettaria cardamomum', family: 'Zingiberaceae', partUsed: 'Seed', uses: 'Spice, Flavoring, Medicine' },
    { commonName: 'Tea (चाय)', hindiName: 'चाय', botanicalName: 'Camellia sinensis', family: 'Theaceae', partUsed: 'Leaf (young bud)', uses: 'Beverage, Anti-oxidant' },
    { commonName: 'Coffee (कॉफी)', hindiName: 'कॉफी', botanicalName: 'Coffea arabica', family: 'Rubiaceae', partUsed: 'Seed (berry)', uses: 'Beverage, Stimulant' },
    { commonName: 'Cocoa (कोको)', hindiName: 'कोको', botanicalName: 'Theobroma cacao', family: 'Malvaceae', partUsed: 'Seed', uses: 'Chocolate, Beverage' },
  ],
  topics: [
    {
      id: 'u2-t1',
      title: 'Cereals – Wheat, Rice, Maize',
      hindiTitle: 'अनाज – गेहूं, चावल, मक्का',
      important: true,
      content: `**अनाज (Cereals)**
Poaceae कुल के घास जाति के पौधे जो मुख्य खाद्यान्न हैं।

**1. Wheat (गेहूं)**
- Botanical name: *Triticum aestivum*
- Family: Poaceae
- Uses: Bread, Chapatti, Pasta, Macaroni
- Nutritional value: Carbohydrates (70%), Protein (12%), Fat (2%)

**2. Rice (चावल)**
- Botanical name: *Oryza sativa*
- Family: Poaceae
- World's most important food crop
- Paddy cultivation - wet/dry methods

**3. Maize (मक्का)**
- Botanical name: *Zea mays*
- Family: Poaceae
- Uses: Corn oil, Corn starch, Animal feed, Popcorn, Biofuel
- C4 plant - high photosynthetic efficiency`,
    },
    {
      id: 'u2-t2',
      title: 'Millets – Jowar, Bajra, Ragi',
      hindiTitle: 'मिलेट्स – ज्वार, बाजरा, रागी',
      important: true,
      content: `**Millets (मिलेट्स)**
कम पानी और खराब मिट्टी में उगने वाले पोषक तत्वों से भरपूर अनाज।

**1. Jowar (ज्वार)**
- Botanical name: *Sorghum bicolor*
- Family: Poaceae
- Drought resistant
- Uses: Roti, Fodder, Biofuel

**2. Bajra (बाजरा)**
- Botanical name: *Pennisetum glaucum*
- Family: Poaceae
- Rich in Iron and Calcium
- Uses: Roti, Khichdi, Porridge

**3. Ragi (रागी/Finger Millet)**
- Botanical name: *Eleusine coracana*
- Family: Poaceae
- Highest Calcium content among millets
- Uses: Roti, Malt beverages, Baby food

**Millets का महत्व:**
- Climate resilient crops
- Gluten-free
- Nutritionally superior
- 2023 = International Year of Millets`,
    },
    {
      id: 'u2-t3',
      title: 'Pseudocereals – Buckwheat, Quinoa, Amaranth',
      hindiTitle: 'स्यूडोसीरियल',
      important: false,
      content: `**Pseudocereals**
ये अनाज की तरह उपयोग किए जाते हैं लेकिन Poaceae कुल के नहीं हैं।

**1. Buckwheat (कुट्टू)**
- *Fagopyrum esculentum*, Family: Polygonaceae
- Gluten-free, फास्टिंग में उपयोग

**2. Quinoa**
- *Chenopodium quinoa*, Family: Amaranthaceae
- Complete protein (सभी amino acids)
- Superfood, South America का मूल

**3. Amaranth (राजगिरा)**
- *Amaranthus spp.*, Family: Amaranthaceae
- High protein, lysine-rich
- Indian festivals में उपयोग`,
    },
    {
      id: 'u2-t4',
      title: 'Legumes – Soybean, Groundnut, Pea',
      hindiTitle: 'फलियाँ – सोयाबीन, मूंगफली, मटर',
      important: true,
      content: `**Legumes (फलियाँ/दालें)**
Fabaceae कुल के पौधे जो nitrogen fixation करते हैं।

**Rhizobium** जड़ों में symbiotic bacteria - N₂ fixation

**प्रमुख Legumes:**

| फसल | Botanical Name | उपयोग |
|---|---|---|
| Soybean | Glycine max | Oil, Protein, Tofu |
| Groundnut | Arachis hypogaea | Oil, Butter |
| Pea | Pisum sativum | Vegetable |
| Lentil | Lens culinaris | Dal |
| Chickpea | Cicer arietinum | Chana dal |
| Mung | Vigna radiata | Dal, Sprouts |

**महत्व:**
- प्रोटीन का सस्ता स्रोत
- मिट्टी की उर्वरता बढ़ाना
- Crop rotation में उपयोगी`,
    },
    {
      id: 'u2-t5',
      title: 'Spices – Turmeric, Pepper, Cardamom',
      hindiTitle: 'मसाले – हल्दी, काली मिर्च, इलायची',
      important: true,
      content: `**Spices (मसाले)**
भोजन में सुगंध, स्वाद और रंग के लिए उपयोग किए जाने वाले पादप उत्पाद।

**प्रमुख मसाले:**

**1. Turmeric (हल्दी)** - *Curcuma longa*, Zingiberaceae
- Rhizome उपयोगी भाग
- Active compound: **Curcumin**
- Uses: Spice, Anti-inflammatory, Antiseptic

**2. Black Pepper (काली मिर्च)** - *Piper nigrum*, Piperaceae
- Fruit उपयोगी भाग
- "King of Spices"
- Active compound: **Piperine**

**3. Cardamom (इलायची)** - *Elettaria cardamomum*, Zingiberaceae
- "Queen of Spices"
- Seed उपयोगी भाग

**4. Ginger (अदरक)** - *Zingiber officinale*, Zingiberaceae
- Rhizome उपयोगी भाग
- Active compound: **Gingerol**

**5. Coriander (धनिया)** - *Coriandrum sativum*, Apiaceae
- Seed और Leaf दोनों उपयोगी`,
    },
    {
      id: 'u2-t6',
      title: 'Beverages – Tea, Coffee, Cocoa',
      hindiTitle: 'पेय पदार्थ – चाय, कॉफी, कोको',
      important: true,
      content: `**Beverages (पेय पदार्थ)**

**1. Tea (चाय)**
- Botanical name: *Camellia sinensis*
- Family: Theaceae
- Part used: Young leaves and buds
- Active compound: **Caffeine, Tannin, Theobromine**
- Origin: China
- India में: Assam, Darjeeling, Nilgiri

**2. Coffee (कॉफी)**
- Botanical name: *Coffea arabica* (Arabica), *C. canephora* (Robusta)
- Family: Rubiaceae
- Part used: Seeds (from berries)
- Active compound: **Caffeine**
- Origin: Ethiopia (Abyssinian Centre)

**3. Cocoa (कोको)**
- Botanical name: *Theobroma cacao*
- Family: Malvaceae
- Part used: Seeds
- Active compound: **Theobromine**
- Uses: Chocolate, Cocoa butter, Beverages
- Origin: Central America`,
    },
  ],
  mcqs: [
    {
      question: 'Rice का वानस्पतिक नाम क्या है?',
      options: ['Triticum aestivum', 'Oryza sativa', 'Zea mays', 'Sorghum bicolor'],
      answer: 1,
      explanation: 'Rice का वानस्पतिक नाम Oryza sativa है, जो Poaceae कुल का सदस्य है।',
    },
    {
      question: 'Tea का botanical name है:',
      options: ['Coffea arabica', 'Camellia sinensis', 'Theobroma cacao', 'Cinchona officinalis'],
      answer: 1,
      explanation: 'Tea का botanical name Camellia sinensis है, Family Theaceae।',
    },
    {
      question: 'Black Pepper को कहते हैं:',
      options: ['Queen of Spices', 'King of Spices', 'Prince of Spices', 'Emperor of Spices'],
      answer: 1,
      explanation: 'Black Pepper (Piper nigrum) को "King of Spices" कहा जाता है।',
    },
    {
      question: 'Buckwheat की Family कौन सी है?',
      options: ['Poaceae', 'Fabaceae', 'Polygonaceae', 'Amaranthaceae'],
      answer: 2,
      explanation: 'Buckwheat (Fagopyrum esculentum) की Family Polygonaceae है।',
    },
    {
      question: 'Ragi में किसकी मात्रा सर्वाधिक होती है?',
      options: ['Iron', 'Calcium', 'Zinc', 'Vitamin C'],
      answer: 1,
      explanation: 'Ragi (Eleusine coracana) में सभी millets की तुलना में Calcium की मात्रा सर्वाधिक होती है।',
    },
    {
      question: 'Cardamom को कहते हैं:',
      options: ['King of Spices', 'Queen of Spices', 'Prince of Spices', 'Herb of Grace'],
      answer: 1,
      explanation: 'Cardamom (Elettaria cardamomum) को "Queen of Spices" कहा जाता है।',
    },
    {
      question: 'Soybean की Family है:',
      options: ['Poaceae', 'Fabaceae', 'Solanaceae', 'Cucurbitaceae'],
      answer: 1,
      explanation: 'Soybean (Glycine max) की Family Fabaceae है।',
    },
    {
      question: 'Turmeric का active compound है:',
      options: ['Piperine', 'Gingerol', 'Curcumin', 'Caffeine'],
      answer: 2,
      explanation: 'Turmeric (Curcuma longa) का active compound Curcumin है, जो anti-inflammatory होता है।',
    },
    {
      question: 'International Year of Millets कब मनाया गया?',
      options: ['2021', '2022', '2023', '2024'],
      answer: 2,
      explanation: 'UN ने 2023 को International Year of Millets घोषित किया था।',
    },
  ],
  pyqs: [
    {
      year: '2023',
      question: 'अनाज और मिलेट्स में अंतर बताइए। प्रमुख अनाजों के वानस्पतिक नाम और कुल लिखिए।',
      marks: 10,
      type: '10mark',
    },
    {
      year: '2022',
      question: 'प्रमुख मसालों के वानस्पतिक नाम, कुल और उपयोग लिखिए।',
      marks: 10,
      type: '10mark',
    },
    {
      year: '2023',
      question: 'Tea और Coffee के botanical name, family और उत्पादन लिखिए।',
      marks: 5,
      type: '5mark',
    },
    {
      year: '2022',
      question: 'Pseudocereals किसे कहते हैं? उदाहरण दीजिए।',
      marks: 2,
      type: '2mark',
    },
    {
      year: '2021',
      question: 'Legumes का महत्व बताइए। Nitrogen fixation कैसे होता है?',
      marks: 5,
      type: '5mark',
    },
  ],
  shortNotes: [
    {
      title: 'Millets का महत्व',
      content: 'Millets जैसे Jowar (Sorghum bicolor), Bajra (Pennisetum glaucum), Ragi (Eleusine coracana) — ये drought tolerant, gluten-free और nutritionally rich हैं। 2023 = International Year of Millets।',
    },
    {
      title: 'Pseudocereals',
      content: 'Poaceae कुल से अलग पौधे जिनके बीज अनाज की तरह उपयोग होते हैं: Buckwheat (Fagopyrum esculentum - Polygonaceae), Quinoa (Chenopodium quinoa - Amaranthaceae), Amaranth (Amaranthus - Amaranthaceae)।',
    },
  ],
  longQuestions: [
    {
      question: 'प्रमुख अनाजों (Cereals) का विस्तृत वर्णन करें।',
      marks: 10,
      answer: `**Cereals (अनाज)**

Cereals, Poaceae कुल के घास जाति के पौधे हैं जिनके दाने मुख्य खाद्य स्रोत हैं।

**1. गेहूं (Wheat)**
- Botanical name: Triticum aestivum, Family: Poaceae
- रबी फसल (Rabi crop)
- Composition: Carbohydrate 70%, Protein 12%
- Uses: Bread, Chapatti, Maida, Suji

**2. चावल (Rice)**
- Botanical name: Oryza sativa, Family: Poaceae
- खरीफ फसल (Kharif crop)
- World's most important food crop
- Paddy field - anaerobic conditions

**3. मक्का (Maize)**
- Botanical name: Zea mays, Family: Poaceae
- C4 plant - high efficiency
- Uses: Corn oil, Starch, Biofuel, Popcorn

**महत्व:**
- कार्बोहाइड्रेट का मुख्य स्रोत
- World food security
- Industrial raw material`,
    },
  ],
  vivaQuestions: [
    'Wheat का botanical name क्या है?',
    'Rice किस कुल से संबंधित है?',
    'Black Pepper को किस नाम से जाना जाता है?',
    'Tea का active compound क्या है?',
    'Pseudocereals और Cereals में क्या अंतर है?',
    'Legumes nitrogen fixation कैसे करते हैं?',
    'Curcumin किस मसाले में पाया जाता है?',
    'Cardamom का botanical name क्या है?',
  ],
  flashcards: [
    { front: 'Wheat का botanical name', back: 'Triticum aestivum (Poaceae)' },
    { front: 'Rice का botanical name', back: 'Oryza sativa (Poaceae)' },
    { front: 'Tea का botanical name', back: 'Camellia sinensis (Theaceae)' },
    { front: 'Coffee का botanical name', back: 'Coffea arabica (Rubiaceae)' },
    { front: 'Turmeric का botanical name', back: 'Curcuma longa (Zingiberaceae)' },
    { front: 'Ragi का botanical name', back: 'Eleusine coracana (Poaceae)' },
    { front: 'Soybean का botanical name', back: 'Glycine max (Fabaceae)' },
    { front: 'King of Spices', back: 'Black Pepper (Piper nigrum)' },
    { front: 'Queen of Spices', back: 'Cardamom (Elettaria cardamomum)' },
    { front: 'Buckwheat का family', back: 'Polygonaceae' },
  ],
  mnemonics: [
    {
      topic: 'Tea, Coffee, Cocoa याद रखने की trick',
      trick: 'TCC - Theaceae, Coffea, Cacao',
      explanation: 'T = Tea (Theaceae), C = Coffee (Coffea arabica, Rubiaceae), C = Cocoa (Cacao = Theobroma, Malvaceae)',
    },
    {
      topic: 'Zingiberaceae family के मसाले',
      trick: 'GTIC',
      explanation: 'Ginger, Turmeric, Indian cardamom, Cardamom — सभी Zingiberaceae',
    },
  ],
  tables: [
    {
      title: 'प्रमुख अनाज (Cereals) - Quick Reference',
      headers: ['अनाज', 'Botanical Name', 'Family', 'मुख्य उपयोग'],
      rows: [
        ['Wheat (गेहूं)', 'Triticum aestivum', 'Poaceae', 'Bread, Chapatti'],
        ['Rice (चावल)', 'Oryza sativa', 'Poaceae', 'Cooked Rice, Flour'],
        ['Maize (मक्का)', 'Zea mays', 'Poaceae', 'Oil, Starch, Feed'],
        ['Jowar (ज्वार)', 'Sorghum bicolor', 'Poaceae', 'Roti, Fodder'],
        ['Bajra (बाजरा)', 'Pennisetum glaucum', 'Poaceae', 'Roti, Porridge'],
        ['Ragi', 'Eleusine coracana', 'Poaceae', 'Roti, Malt'],
      ],
    },
    {
      title: 'प्रमुख मसाले - Quick Reference',
      headers: ['मसाला', 'Botanical Name', 'Family', 'उपयोगी भाग', 'Active Compound'],
      rows: [
        ['Turmeric (हल्दी)', 'Curcuma longa', 'Zingiberaceae', 'Rhizome', 'Curcumin'],
        ['Black Pepper', 'Piper nigrum', 'Piperaceae', 'Fruit', 'Piperine'],
        ['Cardamom', 'Elettaria cardamomum', 'Zingiberaceae', 'Seed', 'Cineole'],
        ['Ginger', 'Zingiber officinale', 'Zingiberaceae', 'Rhizome', 'Gingerol'],
        ['Coriander', 'Coriandrum sativum', 'Apiaceae', 'Seed, Leaf', 'Linalool'],
        ['Chilli', 'Capsicum annuum', 'Solanaceae', 'Fruit', 'Capsaicin'],
      ],
    },
  ],
};

export default unit2;
