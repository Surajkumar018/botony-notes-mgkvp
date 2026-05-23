import { Unit } from '../types';

const unit7: Unit = {
  id: 7,
  title: 'UNIT-VII: Medicinal Plants – Detailed Study',
  hindiTitle: 'इकाई-VII: औषधीय पौधों का विस्तृत अध्ययन',
  keyPoints: [
    'Adhatoda vasica = अडूसा/वासा — Acanthaceae — Anti-asthmatic',
    'Azadirachta indica = नीम — Meliaceae — Antibacterial, Antifungal',
    'Coriandrum sativum = धनिया — Apiaceae — Digestive, Carminative',
    'Datura metel = धतूरा — Solanaceae — Alkaloid: Hyoscine, Scopolamine',
    'Eclipta alba = भृंगराज — Asteraceae — Liver tonic, Hair growth',
    'Emblica officinalis = आँवला — Phyllanthaceae — Vitamin C, Rasayana',
    'Ocimum sanctum = तुलसी — Lamiaceae — Adaptogen, Antibacterial',
    'Phyllanthus amarus = भूमि आँवला — Phyllanthaceae — Hepatoprotective',
    'Ricinus communis = अरंडी — Euphorbiaceae — Castor oil, Purgative',
    'Vinca rosea = सदाबहार — Apocynaceae — Vincristine, Vinblastine (Anti-cancer)',
    'Zingiber officinale = अदरक — Zingiberaceae — Gingerol, Anti-inflammatory',
  ],
  definitions: [
    {
      term: 'Alkaloid (एल्केलॉयड)',
      definition: 'पौधों में पाए जाने वाले नाइट्रोजन युक्त कार्बनिक यौगिक जो शारीरिक क्रियाओं पर प्रभाव डालते हैं। जैसे: Vincristine, Vinblastine, Quinine।',
    },
    {
      term: 'Hepatoprotective',
      definition: 'यकृत (Liver) को रोगों और विषाक्त पदार्थों से सुरक्षित करने वाले पदार्थ या पौधे।',
    },
    {
      term: 'Adaptogen',
      definition: 'ऐसे पदार्थ जो शरीर की तनाव (stress) से लड़ने की क्षमता को बढ़ाते हैं। Tulsi और Ashwagandha प्रमुख adaptogens हैं।',
    },
    {
      term: 'Carminative (वायुनाशक)',
      definition: 'पेट की गैस और अफारा कम करने वाले पदार्थ। जैसे: Coriander, Ginger।',
    },
  ],
  botanicalNames: [
    { commonName: 'Adhatoda / Malabar nut (अडूसा)', hindiName: 'अडूसा/वासा', botanicalName: 'Adhatoda vasica (Justicia adhatoda)', family: 'Acanthaceae', partUsed: 'Leaf, Root, Bark', uses: 'Asthma, Bronchitis, Expectorant' },
    { commonName: 'Neem (नीम)', hindiName: 'नीम', botanicalName: 'Azadirachta indica', family: 'Meliaceae', partUsed: 'All parts', uses: 'Antibacterial, Antifungal, Biopesticide' },
    { commonName: 'Coriander (धनिया)', hindiName: 'धनिया', botanicalName: 'Coriandrum sativum', family: 'Apiaceae', partUsed: 'Seed, Leaf', uses: 'Digestive, Spice, Diuretic' },
    { commonName: 'Datura (धतूरा)', hindiName: 'धतूरा', botanicalName: 'Datura metel', family: 'Solanaceae', partUsed: 'Seed, Leaf, Root', uses: 'Anti-asthmatic, Anticholinergic (TOXIC)' },
    { commonName: 'Bhringraj (भृंगराज)', hindiName: 'भृंगराज', botanicalName: 'Eclipta alba', family: 'Asteraceae', partUsed: 'Whole plant', uses: 'Liver tonic, Hair growth, Jaundice' },
    { commonName: 'Amla (आँवला)', hindiName: 'आँवला', botanicalName: 'Emblica officinalis (Phyllanthus emblica)', family: 'Phyllanthaceae', partUsed: 'Fruit', uses: 'Vitamin C, Rasayana, Anti-aging' },
    { commonName: 'Tulsi (तुलसी)', hindiName: 'तुलसी', botanicalName: 'Ocimum sanctum (O. tenuiflorum)', family: 'Lamiaceae', partUsed: 'Leaf, Seed', uses: 'Adaptogen, Antibacterial, Anti-stress' },
    { commonName: 'Bhumyamalaki (भूमि आँवला)', hindiName: 'भूमि आँवला', botanicalName: 'Phyllanthus amarus', family: 'Phyllanthaceae', partUsed: 'Whole plant', uses: 'Hepatoprotective, Antiviral (Hepatitis B)' },
    { commonName: 'Castor (अरंडी)', hindiName: 'अरंडी/एरण्ड', botanicalName: 'Ricinus communis', family: 'Euphorbiaceae', partUsed: 'Seed (oil)', uses: 'Purgative, Lubricant, Biofuel' },
    { commonName: 'Periwinkle (सदाबहार)', hindiName: 'सदाबहार', botanicalName: 'Catharanthus roseus (Vinca rosea)', family: 'Apocynaceae', partUsed: 'Leaf, Root', uses: 'Anticancer (Vincristine, Vinblastine)' },
    { commonName: 'Ginger (अदरक)', hindiName: 'अदरक/सोंठ', botanicalName: 'Zingiber officinale', family: 'Zingiberaceae', partUsed: 'Rhizome', uses: 'Anti-inflammatory, Digestive, Nausea' },
  ],
  topics: [
    {
      id: 'u7-t1',
      title: 'Adhatoda vasica (Malabar Nut)',
      hindiTitle: 'अडूसा/वासा',
      important: true,
      content: `**Adhatoda vasica (अडूसा)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Adhatoda vasica* (= *Justicia adhatoda*) |
| Hindi name | अडूसा, वासा, अरुषा |
| Family | Acanthaceae |
| Part used | Leaves, Roots, Bark, Flowers |

**Active Compounds:**
- **Vasicine** (मुख्य alkaloid) - bronchodilator
- Vasicinone
- Adhatodine

**Medicinal Uses:**
- Asthma (दमा) और Bronchitis में
- Expectorant (कफ निकालने में)
- Antitussive (खाँसी में)
- Anti-inflammatory

**उत्पाद:** Vasaka Juice, Adhatoda syrup

**विशेषता:** "Lung of India" — respiratory problems की सबसे important plant`,
    },
    {
      id: 'u7-t2',
      title: 'Azadirachta indica (Neem)',
      hindiTitle: 'नीम',
      important: true,
      content: `**Azadirachta indica (नीम)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Azadirachta indica* |
| Hindi name | नीम |
| Family | Meliaceae |
| Part used | All parts (Leaf, Seed, Bark, Root, Flower) |

**Active Compounds:**
- **Azadirachtin** (मुख्य compound) - biopesticide
- Nimbin, Nimbolide
- Gedunin, Margosine

**Medicinal Uses:**
- Antibacterial, Antifungal, Antiviral
- Antidiabetic
- Hepatoprotective
- Anti-malarial (Gedunin)
- Skin diseases (dermatitis)

**Other Uses:**
- Biopesticide - Azadirachtin
- Neem oil - pesticide, cosmetics
- Tooth cleaning (दातुन)
- Biodiesel feedstock

**Important:** Neem patent EPO और India का विवाद (Biopiracy case)`,
    },
    {
      id: 'u7-t3',
      title: 'Coriandrum sativum (Coriander)',
      hindiTitle: 'धनिया',
      important: false,
      content: `**Coriandrum sativum (धनिया)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Coriandrum sativum* |
| Hindi name | धनिया |
| Family | Apiaceae (Umbelliferae) |
| Part used | Seed and Leaf |

**Active Compounds:**
- **Linalool** (essential oil)
- Borneol, Cineole
- Terpinene

**Medicinal Uses:**
- Digestive, Carminative (gas problems)
- Diuretic (kidney)
- Anti-inflammatory
- Antioxidant
- Hypoglycemic (diabetes)

**Culinary Uses:**
- Spice (मसाला)
- Green chutney
- Garnishing`,
    },
    {
      id: 'u7-t4',
      title: 'Datura metel (Thorn Apple)',
      hindiTitle: 'धतूरा',
      important: true,
      content: `**Datura metel (धतूरा)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Datura metel* |
| Hindi name | धतूरा, धुतूरा |
| Family | Solanaceae |
| Part used | Seed, Leaf, Root |

**Active Alkaloids (TOXIC):**
- **Hyoscine** (= Scopolamine) - antimotion sickness
- **Hyoscyamine** → **Atropine** (dilates pupils)
- Stramonine

**Medicinal Uses:**
- Anti-asthmatic (smoking of leaves)
- Anticholinergic drug
- Atropine - Ophthalmology (pupil dilation)
- Motion sickness - Scopolamine patch
- Parkinson's disease

**CAUTION:** **Highly toxic** plant! Self-medication prohibited!

**Interesting fact:** Atropine (from Datura) आँखों में डालने पर pupil dilate होती है।`,
    },
    {
      id: 'u7-t5',
      title: 'Eclipta alba (Bhringraj)',
      hindiTitle: 'भृंगराज',
      important: true,
      content: `**Eclipta alba (भृंगराज)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Eclipta alba* |
| Hindi name | भृंगराज, मार्काव |
| Family | Asteraceae (Compositae) |
| Part used | Whole plant |

**Active Compounds:**
- **Wedelolactone** (liver protection)
- Eclalbasaponin
- Triterpenoids

**Medicinal Uses:**
- **Liver tonic** - Hepatoprotective (Hepatitis, Jaundice)
- **Hair growth** - prevents hair loss
- Antibacterial
- Anti-inflammatory
- Wound healing

**Important:** Ayurveda में "King of liver herbs"`,
    },
    {
      id: 'u7-t6',
      title: 'Emblica officinalis (Amla)',
      hindiTitle: 'आँवला',
      important: true,
      content: `**Emblica officinalis (आँवला / Indian Gooseberry)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Emblica officinalis* (= *Phyllanthus emblica*) |
| Hindi name | आँवला |
| Family | Phyllanthaceae |
| Part used | Fruit |

**Active Compounds:**
- **Vitamin C** (सर्वाधिक - 600-700 mg/100g)
- Tannins (Emblicanin A & B)
- Gallic acid, Ellagic acid
- Flavonoids

**Medicinal Uses:**
- Rasayana (rejuvenator) - anti-aging
- Antioxidant
- Immunomodulator
- Anti-diabetic
- Digestive
- Hair and skin health

**Products:** Chyawanprash, Triphala, Amla juice, Amla pickle

**Important:** Vitamin C heat-stable in Amla (others heat-labile)`,
    },
    {
      id: 'u7-t7',
      title: 'Ocimum sanctum (Tulsi)',
      hindiTitle: 'तुलसी',
      important: true,
      content: `**Ocimum sanctum (तुलसी / Holy Basil)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Ocimum sanctum* (= *O. tenuiflorum*) |
| Hindi name | तुलसी |
| Family | Lamiaceae (Labiatae) |
| Part used | Leaf, Seed, Whole plant |

**Active Compounds:**
- **Eugenol** (essential oil - 70%)
- Rosmarinic acid
- Ursolic acid
- Ocimum sides

**Medicinal Uses:**
- **Adaptogen** - stress बुद्धि
- **Antibacterial, Antifungal, Antiviral**
- Anti-asthmatic (leaf smoking)
- Immunomodulator
- Anti-cancer
- Fever (malaria, cold)

**Religious importance:** Hindus में पवित्र पौधा

**CIMAP variety:** "Parvati" strain`,
    },
    {
      id: 'u7-t8',
      title: 'Phyllanthus amarus',
      hindiTitle: 'भूमि आँवला',
      important: true,
      content: `**Phyllanthus amarus (भूमि आँवला)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Phyllanthus amarus* |
| Hindi name | भूमि आँवला, बहुपत्री |
| Family | Phyllanthaceae (Euphorbiaceae) |
| Part used | Whole plant |

**Active Compounds:**
- **Phyllanthin** और **Hypophyllanthin**
- Phyllemblin
- Corilagin, Geraniin

**Medicinal Uses:**
- **Hepatoprotective** - Liver की सुरक्षा
- **Antiviral** - Hepatitis B virus inhibition
- Antidiabetic
- Diuretic (kidney stones)
- Antibacterial

**Clinical importance:** Hepatitis B treatment में research`,
    },
    {
      id: 'u7-t9',
      title: 'Ricinus communis (Castor)',
      hindiTitle: 'अरंडी/एरण्ड',
      important: true,
      content: `**Ricinus communis (अरंडी)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Ricinus communis* |
| Hindi name | अरंडी, एरण्ड |
| Family | Euphorbiaceae |
| Part used | Seed (Castor oil) |

**Active Compounds:**
- **Ricin** (EXTREMELY TOXIC protein in seed)
- **Ricinoleic acid** (castor oil - 90%)
- Ricinine (alkaloid)

**Medicinal Uses:**
- **Purgative** (जुलाब) - castor oil
- Antifungal
- Anti-inflammatory

**Industrial Uses:**
- **Castor oil** - lubricant, paint, soap, nylon
- Biodiesel feedstock
- Cosmetics (lipstick, hair oil)

**CAUTION:** Ricin - bioterrorism agent! Extremely toxic.`,
    },
    {
      id: 'u7-t10',
      title: 'Vinca rosea / Catharanthus roseus (Sadabahar)',
      hindiTitle: 'सदाबहार',
      important: true,
      content: `**Catharanthus roseus (सदाबहार / Periwinkle)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Catharanthus roseus* (= *Vinca rosea*) |
| Hindi name | सदाबहार |
| Family | Apocynaceae |
| Part used | Leaf, Root |

**Active Alkaloids (★★ MOST IMPORTANT ★★):**
- **Vincristine** - Childhood leukemia treatment
- **Vinblastine** - Hodgkin's lymphoma treatment
- Ajmalicine, Catharanthine
- Leurosine

**Medicinal Uses:**
- **Anticancer drugs** - Vincristine, Vinblastine
- Anti-diabetic
- Anti-hypertensive

**Mechanism:** Tubulin binding → Microtubule disruption → Cell division stops

**MOST IMPORTANT PLANT for exam:** Anticancer compound source`,
    },
    {
      id: 'u7-t11',
      title: 'Zingiber officinale (Ginger)',
      hindiTitle: 'अदरक/सोंठ',
      important: true,
      content: `**Zingiber officinale (अदरक)**

| विशेषता | विवरण |
|---|---|
| Botanical name | *Zingiber officinale* |
| Hindi name | अदरक (fresh), सोंठ (dry) |
| Family | Zingiberaceae |
| Part used | Rhizome |

**Active Compounds:**
- **Gingerol** (fresh ginger - main compound)
- **Shogaol** (dried ginger)
- Zingerone, Paradol
- Volatile oils: Zingiberene, Bisabolene

**Medicinal Uses:**
- **Anti-inflammatory**
- **Anti-nausea** (Morning sickness, Motion sickness)
- Digestive, Carminative
- Anti-arthritic
- Antibacterial, Antifungal
- Anti-cancer (research stage)
- Cold and flu

**Ayurvedic name:** Vishwabheshaj (universal medicine)`,
    },
  ],
  mcqs: [
    {
      question: 'Vinca rosea से प्राप्त anti-cancer drug है:',
      options: ['Quinine', 'Vincristine', 'Morphine', 'Taxol'],
      answer: 1,
      explanation: 'Catharanthus roseus (Vinca rosea) से Vincristine और Vinblastine anti-cancer drugs मिलते हैं।',
    },
    {
      question: 'Adhatoda vasica किस family का है?',
      options: ['Solanaceae', 'Acanthaceae', 'Fabaceae', 'Lamiaceae'],
      answer: 1,
      explanation: 'Adhatoda vasica Acanthaceae family का सदस्य है।',
    },
    {
      question: 'Datura metel का मुख्य alkaloid है:',
      options: ['Morphine', 'Caffeine', 'Hyoscine', 'Quinine'],
      answer: 2,
      explanation: 'Datura metel का मुख्य alkaloid Hyoscine (Scopolamine) है।',
    },
    {
      question: 'Emblica officinalis में सर्वाधिक मात्रा में पाया जाता है:',
      options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
      answer: 2,
      explanation: 'Emblica officinalis (Amla) में Vitamin C की सर्वाधिक मात्रा (600-700 mg/100g) होती है।',
    },
    {
      question: 'Neem का botanical name है:',
      options: ['Melia azedarach', 'Azadirachta indica', 'Neemba baccata', 'Melia dubia'],
      answer: 1,
      explanation: 'Neem का botanical name Azadirachta indica है, Family Meliaceae।',
    },
    {
      question: 'Tulsi का family name है:',
      options: ['Asteraceae', 'Solanaceae', 'Lamiaceae', 'Zingiberaceae'],
      answer: 2,
      explanation: 'Tulsi (Ocimum sanctum) Lamiaceae family का सदस्य है।',
    },
    {
      question: 'Bhringraj (Eclipta alba) का मुख्य उपयोग है:',
      options: ['Anti-cancer', 'Liver tonic', 'Anti-diabetic', 'Anti-malarial'],
      answer: 1,
      explanation: 'Eclipta alba Liver tonic और Hepatoprotective के रूप में उपयोग होती है।',
    },
    {
      question: 'Castor oil किस plant से मिलता है?',
      options: ['Jatropha curcas', 'Pongamia pinnata', 'Ricinus communis', 'Cocos nucifera'],
      answer: 2,
      explanation: 'Castor oil Ricinus communis (Euphorbiaceae) के seeds से मिलता है।',
    },
    {
      question: 'Ginger का मुख्य active compound है:',
      options: ['Curcumin', 'Gingerol', 'Piperine', 'Eugenol'],
      answer: 1,
      explanation: 'Ginger (Zingiber officinale) का मुख्य active compound Gingerol है।',
    },
    {
      question: 'Phyllanthus amarus का मुख्य medical उपयोग है:',
      options: ['Anti-cancer', 'Hepatoprotective', 'Anti-diabetic', 'Diuretic'],
      answer: 1,
      explanation: 'Phyllanthus amarus मुख्यतः Hepatoprotective (Liver protection) और Hepatitis B treatment में उपयोगी है।',
    },
  ],
  pyqs: [
    {
      year: '2023',
      question: 'Vinca rosea के botanical name, family, active compounds और medicinal uses का वर्णन करें।',
      marks: 5,
      type: '5mark',
    },
    {
      year: '2022',
      question: 'Azadirachta indica (Neem) की आर्थिक और औषधीय उपयोगिता का वर्णन करें।',
      marks: 10,
      type: '10mark',
    },
    {
      year: '2023',
      question: 'निम्नलिखित पर टिप्पणी लिखिए: (a) Tulsi (b) Amla (c) Ginger',
      marks: 10,
      type: '10mark',
    },
    {
      year: '2022',
      question: 'Datura metel के medicinal uses और alkaloids का वर्णन करें।',
      marks: 5,
      type: '5mark',
    },
    {
      year: '2021',
      question: 'Ricinus communis का economic और medicinal importance लिखिए।',
      marks: 5,
      type: '5mark',
    },
    {
      year: '2023',
      question: 'किन्हीं पाँच औषधीय पौधों के Botanical names, Family और uses की तालिका बनाइए।',
      marks: 10,
      type: '10mark',
    },
  ],
  shortNotes: [
    {
      title: 'Vinca rosea - Anti-cancer Plant',
      content: 'Botanical: Catharanthus roseus, Family: Apocynaceae। Active alkaloids: Vincristine (childhood leukemia), Vinblastine (Hodgkin\'s lymphoma)। Mechanism: Tubulin binding, microtubule disruption। सबसे important anticancer plant।',
    },
    {
      title: 'Neem (Azadirachta indica)',
      content: 'Family: Meliaceae। Active: Azadirachtin (biopesticide), Nimbin, Nimbolide। Uses: Antibacterial, Antifungal, Anti-malarial, Biopesticide, Tooth cleaning। Biopiracy case: EPO vs India।',
    },
    {
      title: 'Amla (Emblica officinalis)',
      content: 'Family: Phyllanthaceae। Vitamin C - 600-700 mg/100g (highest). Heat-stable Vitamin C। Uses: Rasayana, Anti-aging, Antioxidant। Products: Chyawanprash, Triphala।',
    },
  ],
  longQuestions: [
    {
      question: 'किन्हीं पाँच औषधीय पौधों का botanical name, family, part used, active compounds और medicinal uses सहित वर्णन करें।',
      marks: 10,
      answer: `**1. Tulsi (Ocimum sanctum)**
- Family: Lamiaceae
- Part used: Leaf, Seed
- Active: Eugenol (70%), Rosmarinic acid
- Uses: Adaptogen, Antibacterial, Anti-stress

**2. Neem (Azadirachta indica)**
- Family: Meliaceae
- Part used: All parts
- Active: Azadirachtin, Nimbin
- Uses: Antibacterial, Antifungal, Biopesticide

**3. Amla (Emblica officinalis)**
- Family: Phyllanthaceae
- Part used: Fruit
- Active: Vitamin C (600-700 mg), Tannins
- Uses: Rasayana, Antioxidant, Immunomodulator

**4. Vinca rosea (Catharanthus roseus)**
- Family: Apocynaceae
- Part used: Leaf, Root
- Active: Vincristine, Vinblastine
- Uses: Anti-cancer (Leukemia, Lymphoma)

**5. Ginger (Zingiber officinale)**
- Family: Zingiberaceae
- Part used: Rhizome
- Active: Gingerol, Shogaol
- Uses: Anti-inflammatory, Anti-nausea, Digestive`,
    },
  ],
  vivaQuestions: [
    'Vinca rosea से कौन-से anti-cancer drugs मिलते हैं?',
    'Neem का biopesticide कौन सा compound है?',
    'Amla में कौन सा Vitamin सर्वाधिक होता है?',
    'Datura metel किस family का है?',
    'Tulsi का active compound क्या है?',
    'Bhringraj का मुख्य उपयोग क्या है?',
    'Ricinus communis (Castor) से क्या मिलता है?',
    'Phyllanthus amarus किस रोग में उपयोगी है?',
    'Adhatoda vasica का मुख्य alkaloid क्या है?',
    'Ginger का Ayurvedic नाम क्या है?',
  ],
  flashcards: [
    { front: 'Vincristine - किस plant से', back: 'Catharanthus roseus (Vinca rosea) - Apocynaceae' },
    { front: 'Vasicine - किस plant से', back: 'Adhatoda vasica - Acanthaceae' },
    { front: 'Azadirachtin - किस plant से', back: 'Azadirachta indica (Neem) - Meliaceae' },
    { front: 'Gingerol - किस plant से', back: 'Zingiber officinale (Ginger) - Zingiberaceae' },
    { front: 'Wedelolactone - किस plant से', back: 'Eclipta alba (Bhringraj) - Asteraceae' },
    { front: 'Ricin - किस plant से', back: 'Ricinus communis (Castor) - Euphorbiaceae' },
    { front: 'Eugenol - किस plant से', back: 'Ocimum sanctum (Tulsi) - Lamiaceae' },
    { front: 'Hyoscine - किस plant से', back: 'Datura metel - Solanaceae' },
    { front: 'Amla में Vitamin C', back: '600-700 mg/100g - सर्वाधिक' },
    { front: 'Phyllanthus amarus - use', back: 'Hepatoprotective, Hepatitis B - Phyllanthaceae' },
  ],
  mnemonics: [
    {
      topic: '11 Medicinal Plants याद रखने की trick',
      trick: 'A-A-C-D-E-E-O-P-R-V-Z',
      explanation: 'Adhatoda, Azadirachta, Coriandrum, Datura, Eclipta, Emblica, Ocimum, Phyllanthus, Ricinus, Vinca, Zingiber — AACDEEOPRVZ',
    },
    {
      topic: 'Vinca rosea anti-cancer drugs',
      trick: 'VinBa और VinCri',
      explanation: 'Vin-Blastine (Hodgkin Lymphoma), Vin-Cristine (Childhood Leukemia)',
    },
  ],
  tables: [
    {
      title: '11 Medicinal Plants - Complete Quick Reference',
      headers: ['Plant', 'Botanical Name', 'Family', 'Part Used', 'Key Compound', 'Main Use'],
      rows: [
        ['Adhatoda', 'Adhatoda vasica', 'Acanthaceae', 'Leaf, Bark', 'Vasicine', 'Asthma, Bronchitis'],
        ['Neem', 'Azadirachta indica', 'Meliaceae', 'All parts', 'Azadirachtin', 'Antibacterial, Biopesticide'],
        ['Coriander', 'Coriandrum sativum', 'Apiaceae', 'Seed, Leaf', 'Linalool', 'Digestive, Spice'],
        ['Datura', 'Datura metel', 'Solanaceae', 'Seed, Leaf', 'Hyoscine', 'Anti-asthmatic (TOXIC)'],
        ['Bhringraj', 'Eclipta alba', 'Asteraceae', 'Whole plant', 'Wedelolactone', 'Liver tonic, Hair'],
        ['Amla', 'Emblica officinalis', 'Phyllanthaceae', 'Fruit', 'Vitamin C', 'Rasayana, Antioxidant'],
        ['Tulsi', 'Ocimum sanctum', 'Lamiaceae', 'Leaf, Seed', 'Eugenol', 'Adaptogen, Antibacterial'],
        ['Bhumyamalaki', 'Phyllanthus amarus', 'Phyllanthaceae', 'Whole plant', 'Phyllanthin', 'Hepatoprotective'],
        ['Castor', 'Ricinus communis', 'Euphorbiaceae', 'Seed (oil)', 'Ricinoleic acid', 'Purgative, Lubricant'],
        ['Sadabahar', 'Catharanthus roseus', 'Apocynaceae', 'Leaf, Root', 'Vincristine', 'Anti-cancer'],
        ['Ginger', 'Zingiber officinale', 'Zingiberaceae', 'Rhizome', 'Gingerol', 'Anti-inflammatory'],
      ],
    },
  ],
};

export default unit7;
