import { Unit } from '../types';

const unit3: Unit = {
  id: 3,
  title: 'UNIT-III: Economic Uses – Oils, Sugar, Timber, Biofuel',
  hindiTitle: 'इकाई-III: आर्थिक उपयोग – तेल, चीनी, लकड़ी, जैव ईंधन',
  keyPoints: [
    'Edible oils = खाने योग्य तेल — Groundnut, Mustard, Coconut, Sunflower',
    'Essential oils = सुगंधित तेल — Rose, Lavender, Eucalyptus',
    'Sugar crops = Sugarcane (Saccharum officinarum), Sugar beet (Beta vulgaris)',
    'Timber plants = लकड़ी के वृक्ष — Teak, Sal, Pine, Sandalwood',
    'Biofuel crops = जैव ईंधन — Jatropha, Pongamia, Maize',
    'Sugarcane Family = Poaceae, Part used = Stem (juice)',
    'Teak = Tectona grandis, Family Lamiaceae',
    'Sandalwood = Santalum album, Family Santalaceae',
  ],
  definitions: [
    {
      term: 'Edible Oils (खाद्य तेल)',
      definition: 'पौधों के बीज, फल या अन्य भागों से निकाले गए वे तेल जो भोजन पकाने और खाने के लिए उपयुक्त हैं।',
    },
    {
      term: 'Essential Oils (वाष्पशील/सुगंधित तेल)',
      definition: 'पौधों से प्राप्त वाष्पशील, सुगंधित यौगिक जो सामान्यतः पत्तियों, फूलों, छाल या बीजों में पाए जाते हैं। ये पानी में नहीं घुलते।',
    },
    {
      term: 'Biofuel (जैव ईंधन)',
      definition: 'जीवित जैविक पदार्थों (पौधों) से उत्पन्न ईंधन। जैसे: Bioethanol (sugarcane से) और Biodiesel (Jatropha से)।',
    },
    {
      term: 'Timber (इमारती लकड़ी)',
      definition: 'निर्माण कार्यों (घर, फर्नीचर, पुल) में उपयोग होने वाली वृक्षों की लकड़ी। Hardwood (जैसे Teak) और Softwood (जैसे Pine) दो प्रकार।',
    },
  ],
  botanicalNames: [
    { commonName: 'Groundnut (मूंगफली)', hindiName: 'मूंगफली', botanicalName: 'Arachis hypogaea', family: 'Fabaceae', partUsed: 'Seed', uses: 'Edible oil, Butter, Protein' },
    { commonName: 'Mustard (सरसों)', hindiName: 'सरसों', botanicalName: 'Brassica juncea', family: 'Brassicaceae', partUsed: 'Seed', uses: 'Cooking oil, Pickle, Medicine' },
    { commonName: 'Coconut (नारियल)', hindiName: 'नारियल', botanicalName: 'Cocos nucifera', family: 'Arecaceae', partUsed: 'Endosperm/Fruit', uses: 'Cooking oil, Cosmetics, Wood' },
    { commonName: 'Sunflower (सूरजमुखी)', hindiName: 'सूरजमुखी', botanicalName: 'Helianthus annuus', family: 'Asteraceae', partUsed: 'Seed', uses: 'Edible oil, Bird feed' },
    { commonName: 'Rose (गुलाब)', hindiName: 'गुलाब', botanicalName: 'Rosa damascena', family: 'Rosaceae', partUsed: 'Flower petals', uses: 'Essential oil (Attar), Perfume' },
    { commonName: 'Eucalyptus', hindiName: 'नीलगिरि', botanicalName: 'Eucalyptus globulus', family: 'Myrtaceae', partUsed: 'Leaf', uses: 'Essential oil, Medicine, Timber' },
    { commonName: 'Sugarcane (गन्ना)', hindiName: 'गन्ना', botanicalName: 'Saccharum officinarum', family: 'Poaceae', partUsed: 'Stem', uses: 'Sugar, Jaggery, Ethanol' },
    { commonName: 'Sugar beet', hindiName: 'चुकंदर', botanicalName: 'Beta vulgaris', family: 'Chenopodiaceae', partUsed: 'Root', uses: 'Sugar extraction' },
    { commonName: 'Teak (सागौन)', hindiName: 'सागौन', botanicalName: 'Tectona grandis', family: 'Lamiaceae', partUsed: 'Wood', uses: 'Furniture, Ship building, Flooring' },
    { commonName: 'Sal (साल)', hindiName: 'साल', botanicalName: 'Shorea robusta', family: 'Dipterocarpaceae', partUsed: 'Wood, Resin', uses: 'Timber, Resin, Railway sleepers' },
    { commonName: 'Sandalwood (चंदन)', hindiName: 'चंदन', botanicalName: 'Santalum album', family: 'Santalaceae', partUsed: 'Heartwood', uses: 'Perfume, Incense, Carving' },
    { commonName: 'Jatropha', hindiName: 'रतनजोत', botanicalName: 'Jatropha curcas', family: 'Euphorbiaceae', partUsed: 'Seed oil', uses: 'Biodiesel, Non-edible oil' },
    { commonName: 'Pongamia', hindiName: 'करंज', botanicalName: 'Pongamia pinnata', family: 'Fabaceae', partUsed: 'Seed oil', uses: 'Biodiesel, Biopesticide' },
  ],
  topics: [
    {
      id: 'u3-t1',
      title: 'Edible Oils (खाद्य तेल)',
      hindiTitle: 'खाद्य तेल',
      important: true,
      content: `**खाद्य तेल (Edible Oils)**

पौधों से प्राप्त तेल जो खाना पकाने में उपयोग होते हैं।

**प्रमुख Edible Oils:**

| तेल | Botanical Name | Family | उपयोगी भाग |
|---|---|---|---|
| Groundnut (मूंगफली) | Arachis hypogaea | Fabaceae | Seed |
| Mustard (सरसों) | Brassica juncea | Brassicaceae | Seed |
| Coconut (नारियल) | Cocos nucifera | Arecaceae | Endosperm |
| Sunflower (सूरजमुखी) | Helianthus annuus | Asteraceae | Seed |
| Sesame (तिल) | Sesamum indicum | Pedaliaceae | Seed |
| Soybean | Glycine max | Fabaceae | Seed |
| Olive | Olea europaea | Oleaceae | Fruit |
| Palm | Elaeis guineensis | Arecaceae | Fruit |

**तेल निकालने की विधियाँ:**
1. Cold Press (कोल्ड प्रेस)
2. Solvent Extraction (solvent निष्कर्षण)
3. Steam Distillation (भाप आसवन)

**महत्व:**
- ऊर्जा का स्रोत
- Fat soluble vitamins का वाहक
- Cooking medium`,
    },
    {
      id: 'u3-t2',
      title: 'Essential Oils (वाष्पशील तेल)',
      hindiTitle: 'सुगंधित/वाष्पशील तेल',
      important: true,
      content: `**Essential Oils (वाष्पशील तेल)**

वाष्पशील, सुगंधित, hydrophobic यौगिक जो पौधों के विभिन्न भागों में पाए जाते हैं।

**प्रमुख Essential Oils:**

| पौधा | Botanical Name | Family | उपयोगी भाग | उपयोग |
|---|---|---|---|---|
| Rose | Rosa damascena | Rosaceae | Flower | Perfume, Attar |
| Eucalyptus | Eucalyptus globulus | Myrtaceae | Leaf | Medicine, Camphor |
| Lavender | Lavandula officinalis | Lamiaceae | Flower | Perfume, Aromatherapy |
| Peppermint | Mentha piperita | Lamiaceae | Leaf | Medicine, Flavor |
| Sandalwood | Santalum album | Santalaceae | Heartwood | Perfume, Incense |
| Lemon grass | Cymbopogon citratus | Poaceae | Leaf | Perfume, Insect repellent |

**निष्कर्षण विधि:**
- Steam Distillation (सबसे सामान्य)
- Cold pressing
- Solvent extraction (Enfleurage)

**उपयोग:**
- Perfumery and cosmetics
- Aromatherapy
- Food flavoring
- Pharmaceuticals`,
    },
    {
      id: 'u3-t3',
      title: 'Sugar Crops (शर्करा फसलें)',
      hindiTitle: 'शर्करा फसलें',
      important: true,
      content: `**Sugar Crops (शर्करा फसलें)**

**1. Sugarcane (गन्ना)**
- Botanical name: *Saccharum officinarum*
- Family: Poaceae
- Part used: Stem (juice)
- Sugar content: 10-20%
- Products: Sugar, Jaggery (गुड़), Khandsari, Molasses, Ethanol
- India: 2nd largest producer

**2. Sugar beet**
- Botanical name: *Beta vulgaris*
- Family: Chenopodiaceae (Amaranthaceae)
- Part used: Root (taproot)
- Sugar content: 15-20%
- Mainly in temperate regions (Europe)

**चीनी उत्पादन प्रक्रिया:**
Cane → Juice extraction → Clarification → Evaporation → Crystallization → Raw sugar → Refining → White sugar

**Sugarcane के उत्पाद:**
- Sugar (चीनी)
- Jaggery (गुड़)
- Molasses (शीरा) — rum और industrial alcohol के लिए
- Bagasse (खोई) — paper, biofuel
- Ethanol — biofuel`,
    },
    {
      id: 'u3-t4',
      title: 'Timber Plants (इमारती लकड़ी)',
      hindiTitle: 'इमारती लकड़ी के वृक्ष',
      important: true,
      content: `**Timber Plants (इमारती लकड़ी)**

**Hardwood (कठोर लकड़ी):**

| वृक्ष | Botanical Name | Family | उपयोग |
|---|---|---|---|
| Teak (सागौन) | Tectona grandis | Lamiaceae | Furniture, Shipbuilding |
| Sal (साल) | Shorea robusta | Dipterocarpaceae | Railway sleepers |
| Shisham (शीशम) | Dalbergia sissoo | Fabaceae | Furniture, Carving |
| Mahogany | Swietenia mahagoni | Meliaceae | Furniture, Interior |
| Sandalwood | Santalum album | Santalaceae | Carving, Perfume |
| Bamboo | Bambusa spp. | Poaceae | Construction, Paper |

**Softwood (कोमल लकड़ी):**

| वृक्ष | Botanical Name | Family | उपयोग |
|---|---|---|---|
| Pine (चीड़) | Pinus sylvestris | Pinaceae | Paper, Furniture |
| Cedar (देवदार) | Cedrus deodara | Pinaceae | Construction |
| Fir | Abies spp. | Pinaceae | Paper, Furniture |

**Teak (सागौन) का महत्व:**
- सबसे मूल्यवान टिंबर
- दीमक प्रतिरोधी (Termite resistant)
- जल प्रतिरोधी`,
    },
    {
      id: 'u3-t5',
      title: 'Biofuel Crops (जैव ईंधन फसलें)',
      hindiTitle: 'जैव ईंधन फसलें',
      important: true,
      content: `**Biofuel Crops (जैव ईंधन फसलें)**

**Biofuels के प्रकार:**
1. **Bioethanol** - sugarcane, maize से
2. **Biodiesel** - Jatropha, Pongamia से
3. **Biogas** - organic waste से

**प्रमुख Biofuel plants:**

**1. Jatropha (रतनजोत)**
- Botanical name: *Jatropha curcas*
- Family: Euphorbiaceae
- Part used: Seed oil (38-40% oil)
- Non-edible oil
- Government का "Green Gold" project

**2. Pongamia (करंज)**
- Botanical name: *Pongamia pinnata*
- Family: Fabaceae
- Part used: Seed oil
- Nitrogen fixing plant

**3. Sugarcane**
- Botanical name: *Saccharum officinarum*
- Bioethanol production
- India में National Biofuel Policy 2018

**4. Maize**
- *Zea mays* - Starch से ethanol

**Biofuel के लाभ:**
- Renewable energy
- CO₂ neutral
- Rural employment
- Import substitution`,
    },
  ],
  mcqs: [
    {
      question: 'Sugarcane का botanical name है:',
      options: ['Beta vulgaris', 'Saccharum officinarum', 'Sorghum bicolor', 'Zea mays'],
      answer: 1,
      explanation: 'Sugarcane का botanical name Saccharum officinarum है, Family Poaceae।',
    },
    {
      question: 'Teak का botanical name है:',
      options: ['Shorea robusta', 'Dalbergia sissoo', 'Tectona grandis', 'Santalum album'],
      answer: 2,
      explanation: 'Teak (सागौन) का botanical name Tectona grandis है, Family Lamiaceae।',
    },
    {
      question: 'Jatropha किस family का सदस्य है?',
      options: ['Fabaceae', 'Euphorbiaceae', 'Solanaceae', 'Asteraceae'],
      answer: 1,
      explanation: 'Jatropha curcas Euphorbiaceae family का सदस्य है।',
    },
    {
      question: 'Rose का essential oil किस part से निकाला जाता है?',
      options: ['Leaf', 'Root', 'Flower petals', 'Stem'],
      answer: 2,
      explanation: 'Rose (Rosa damascena) का essential oil flower petals से steam distillation द्वारा निकाला जाता है।',
    },
    {
      question: 'Mustard का botanical name है:',
      options: ['Brassica oleracea', 'Brassica juncea', 'Helianthus annuus', 'Arachis hypogaea'],
      answer: 1,
      explanation: 'Mustard (सरसों) का botanical name Brassica juncea है, Family Brassicaceae।',
    },
    {
      question: 'Sandalwood का botanical name है:',
      options: ['Shorea robusta', 'Tectona grandis', 'Santalum album', 'Cedrus deodara'],
      answer: 2,
      explanation: 'Sandalwood (चंदन) का botanical name Santalum album है, Family Santalaceae।',
    },
    {
      question: 'Sugar beet का कौन सा भाग उपयोग में आता है?',
      options: ['Stem', 'Seed', 'Root', 'Leaf'],
      answer: 2,
      explanation: 'Sugar beet (Beta vulgaris) में taproot में sucrose संग्रहित होता है।',
    },
    {
      question: 'Pongamia किस family का है?',
      options: ['Euphorbiaceae', 'Fabaceae', 'Arecaceae', 'Asteraceae'],
      answer: 1,
      explanation: 'Pongamia pinnata Fabaceae family का सदस्य है और nitrogen fixation करता है।',
    },
  ],
  pyqs: [
    {
      year: '2023',
      question: 'आर्थिक महत्व के तेल वाले पौधों का वर्णन उनके botanical name, family और part used सहित करें।',
      marks: 10,
      type: '10mark',
    },
    {
      year: '2022',
      question: 'Teak और Sal के botanical name, family, distribution और uses लिखिए।',
      marks: 5,
      type: '5mark',
    },
    {
      year: '2023',
      question: 'Jatropha को biofuel crop क्यों माना जाता है? वर्णन करें।',
      marks: 5,
      type: '5mark',
    },
    {
      year: '2022',
      question: 'Essential oils और Edible oils में अंतर बताइए।',
      marks: 2,
      type: '2mark',
    },
    {
      year: '2021',
      question: 'Sugarcane की खेती और उत्पाद का वर्णन करें।',
      marks: 10,
      type: '10mark',
    },
  ],
  shortNotes: [
    {
      title: 'Jatropha - Biofuel Plant',
      content: 'Jatropha curcas (Euphorbiaceae) - रतनजोत। Non-edible oil से biodiesel। Seed में 38-40% तेल। सूखे क्षेत्रों में उगता है। India में National Biofuel Policy 2018 के तहत प्रोत्साहन। "Green Gold" कहलाता है।',
    },
    {
      title: 'Teak (Tectona grandis)',
      content: 'Family: Lamiaceae। दीमक और जल प्रतिरोधी सबसे मूल्यवान hardwood। Uses: Furniture, Ship building, Flooring। India में Kerala, Karnataka, MP में पाया जाता है।',
    },
  ],
  longQuestions: [
    {
      question: 'आर्थिक महत्व के तेल वाले पौधों का वर्णन करें।',
      marks: 10,
      answer: `**Oils का परिचय:**
पौधों से दो प्रकार के तेल मिलते हैं: (1) Edible oils - खाने योग्य, (2) Essential oils - सुगंधित/वाष्पशील

**Edible Oils:**
- Groundnut (Arachis hypogaea) - Fabaceae - Seed
- Mustard (Brassica juncea) - Brassicaceae - Seed
- Coconut (Cocos nucifera) - Arecaceae - Endosperm
- Sunflower (Helianthus annuus) - Asteraceae - Seed

**Essential Oils:**
- Rose (Rosa damascena) - Rosaceae - Flower petals
- Eucalyptus (E. globulus) - Myrtaceae - Leaf
- Lavender (Lavandula) - Lamiaceae - Flower
- Peppermint (Mentha piperita) - Lamiaceae - Leaf

**निष्कर्षण:** Steam distillation, Cold pressing, Solvent extraction
**उपयोग:** Food, Medicine, Perfumery, Cosmetics`,
    },
  ],
  vivaQuestions: [
    'Teak का botanical name क्या है?',
    'Sandalwood किस family से संबंधित है?',
    'Essential oil और Edible oil में क्या अंतर है?',
    'Jatropha का biofuel में क्या महत्व है?',
    'Sugarcane का कौन सा भाग उपयोग होता है?',
    'Steam distillation किसके लिए उपयोग होती है?',
    'Hardwood और Softwood में अंतर बताइए।',
    'Pongamia का क्या उपयोग है?',
  ],
  flashcards: [
    { front: 'Teak का botanical name', back: 'Tectona grandis (Lamiaceae)' },
    { front: 'Sandalwood का botanical name', back: 'Santalum album (Santalaceae)' },
    { front: 'Sugarcane का botanical name', back: 'Saccharum officinarum (Poaceae)' },
    { front: 'Jatropha का family', back: 'Euphorbiaceae' },
    { front: 'Rose essential oil', back: 'Rosa damascena - Flower petals से' },
    { front: 'Mustard oil', back: 'Brassica juncea (Brassicaceae)' },
    { front: 'Sal का botanical name', back: 'Shorea robusta (Dipterocarpaceae)' },
    { front: 'Groundnut oil', back: 'Arachis hypogaea (Fabaceae)' },
  ],
  mnemonics: [
    {
      topic: 'प्रमुख Edible Oils',
      trick: 'GMCSS',
      explanation: 'Groundnut, Mustard, Coconut, Sunflower, Sesame — "GMC SS" = Good Motor Cars Speed Steadily',
    },
  ],
  tables: [
    {
      title: 'Timber Plants - Quick Reference',
      headers: ['वृक्ष', 'Botanical Name', 'Family', 'प्रकार', 'मुख्य उपयोग'],
      rows: [
        ['Teak', 'Tectona grandis', 'Lamiaceae', 'Hardwood', 'Furniture, Ships'],
        ['Sal', 'Shorea robusta', 'Dipterocarpaceae', 'Hardwood', 'Railway sleepers'],
        ['Shisham', 'Dalbergia sissoo', 'Fabaceae', 'Hardwood', 'Furniture'],
        ['Sandalwood', 'Santalum album', 'Santalaceae', 'Hardwood', 'Perfume, Carving'],
        ['Pine', 'Pinus sylvestris', 'Pinaceae', 'Softwood', 'Paper, Furniture'],
        ['Cedar', 'Cedrus deodara', 'Pinaceae', 'Softwood', 'Construction'],
      ],
    },
  ],
};

export default unit3;
