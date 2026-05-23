import { Unit } from '../types';

const unit5: Unit = {
  id: 5,
  title: 'UNIT-V: Patents, IPR, WTO, TRIPS, WIPO',
  hindiTitle: 'इकाई-V: पेटेंट, आईपीआर, विश्व व्यापार संगठन',
  keyPoints: [
    'IPR = Intellectual Property Rights = बौद्धिक संपदा अधिकार',
    'WTO = World Trade Organization, 1995 में स्थापित',
    'TRIPS = Trade Related Aspects of Intellectual Property Rights',
    'WIPO = World Intellectual Property Organization, 1967',
    'Patent Act 1970 = भारत में पेटेंट का मुख्य कानून',
    'Patent अवधि = 20 वर्ष',
    'Traditional Knowledge Digital Library (TKDL) = भारत का database',
    'Biopiracy = Traditional knowledge की अनुचित चोरी',
  ],
  definitions: [
    {
      term: 'Intellectual Property Rights (IPR)',
      definition: 'मानव बुद्धि द्वारा निर्मित रचनाओं (आविष्कार, साहित्य, कला) पर कानूनी अधिकार जो उनके निर्माता को विशेष उपयोग का अधिकार देता है।',
    },
    {
      term: 'Patent (पेटेंट)',
      definition: 'एक विशेष आविष्कार के लिए सरकार द्वारा दिया गया अनन्य अधिकार (20 वर्ष के लिए) जो आविष्कारक को उस आविष्कार के उत्पादन, उपयोग और बिक्री का एकाधिकार देता है।',
    },
    {
      term: 'TRIPS (Trade Related Intellectual Property Rights)',
      definition: 'WTO के तहत 1994 में हस्ताक्षरित समझौता जो बौद्धिक संपदा अधिकारों के न्यूनतम मानक निर्धारित करता है।',
    },
    {
      term: 'Biopiracy (जैव-चोरी)',
      definition: 'विकासशील देशों के जैविक संसाधनों और पारंपरिक ज्ञान का अनुचित एवं अवैध उपयोग करके विकसित देशों द्वारा patent प्राप्त करना।',
    },
    {
      term: 'Traditional Knowledge (पारंपरिक ज्ञान)',
      definition: 'किसी समुदाय का पीढ़ियों से चला आ रहा ज्ञान जो पौधों, पशुओं, जलवायु आदि के बारे में होता है।',
    },
  ],
  topics: [
    {
      id: 'u5-t1',
      title: 'WTO and TRIPS',
      hindiTitle: 'WTO और TRIPS',
      important: true,
      content: `**WTO (World Trade Organization)**

- Full form: World Trade Organization
- Established: 1 January 1995
- Replaced: GATT (General Agreement on Tariffs and Trade)
- HQ: Geneva, Switzerland
- Members: 164 countries (India सदस्य)
- Role: International trade rules बनाना

**WTO के कार्य:**
1. Trade barriers कम करना
2. Dispute settlement
3. Intellectual property protection (TRIPS)
4. Trade policy review

---

**TRIPS (Trade Related Aspects of Intellectual Property Rights)**

- Part of WTO agreement (1994 Marrakesh Agreement)
- Effective: 1 January 1995
- Sets minimum standards for IP protection

**TRIPS में शामिल IPR:**
1. Patents
2. Trademarks
3. Copyrights
4. Geographical Indications
5. Industrial Designs
6. Trade Secrets

**TRIPS और भारत:**
- India ने TRIPS compliance के लिए Patent Act 1970 में amendments किए
- 2005 में major amendment
- Compulsory licensing का प्रावधान`,
    },
    {
      id: 'u5-t2',
      title: 'WIPO',
      hindiTitle: 'WIPO - विश्व बौद्धिक संपदा संगठन',
      important: true,
      content: `**WIPO (World Intellectual Property Organization)**

- Full form: World Intellectual Property Organization
- Established: 1967
- Part of: United Nations (UN)
- HQ: Geneva, Switzerland
- India सदस्य

**WIPO के कार्य:**
1. IP system को global level पर promote करना
2. International IP treaties administer करना
3. Developing countries को technical assistance
4. Traditional Knowledge की protection

**WIPO द्वारा administered treaties:**
- Paris Convention (Patents, Trademarks)
- Berne Convention (Copyright)
- PCT (Patent Cooperation Treaty)
- CBD (Convention on Biological Diversity)

**Traditional Knowledge में WIPO की भूमिका:**
- WIPO IGC (Intergovernmental Committee)
- TK और genetic resources की protection
- Biopiracy रोकना`,
    },
    {
      id: 'u5-t3',
      title: 'Patent Act 1970 and Amendments',
      hindiTitle: 'भारतीय पेटेंट कानून',
      important: true,
      content: `**Indian Patent Act 1970**

**Patent क्या है?**
सरकार द्वारा आविष्कारक को दिया गया **20 वर्ष का एकाधिकार**।

**Patent की शर्तें:**
1. **Novelty** - नया होना चाहिए
2. **Inventive Step (Non-obviousness)** - स्पष्ट नहीं होना
3. **Industrial Applicability** - उपयोग योग्य होना

**Patent Act 1970 के प्रमुख प्रावधान:**
- Patent Office: Delhi, Mumbai, Chennai, Kolkata में
- Patent duration: 20 years
- Compulsory Licensing (अनिवार्य लाइसेंस) का प्रावधान

**Major Amendments:**
1. **1999 Amendment:** Mail box provision (Pharma/Agro chemicals के लिए)
2. **2002 Amendment:** TRIPS compliance, 20 years duration
3. **2005 Amendment:** Product patents in food and pharma

**Section 3(d) - भारत की खास धारा:**
- Mere discovery of new property/use नहीं पाता patent
- Evergreening रोकता है
- Novartis case (2013) - famous case

**Types of Patents:**
1. Utility Patent
2. Design Patent
3. Plant Patent

**Biopiracy के उदाहरण:**
- Turmeric patent (USA by Univ. of Mississippi) - Challenged by India
- Neem patent (European Patent Office)
- Basmati Rice patent (RiceTec USA)`,
    },
    {
      id: 'u5-t4',
      title: 'Traditional Knowledge',
      hindiTitle: 'पारंपरिक ज्ञान संरक्षण',
      important: true,
      content: `**Traditional Knowledge (पारंपरिक ज्ञान)**

**TKDL (Traditional Knowledge Digital Library):**
- भारत सरकार और CSIR द्वारा 2001 में स्थापित
- 900 medicinal plants की 34 million pages जानकारी
- 5 languages में (English, German, French, Japanese, Spanish)
- Biopiracy रोकने के लिए महत्वपूर्ण tool

**GI (Geographical Indication):**
- किसी क्षेत्र विशेष के उत्पाद की पहचान
- Examples: Basmati Rice, Darjeeling Tea, Mysore Silk

**CBD (Convention on Biological Diversity, 1992):**
- Biological resources पर sovereign rights
- Access and Benefit Sharing (ABS)
- Nagoya Protocol (2010)

**Benefit Sharing:**
- Traditional knowledge use करने पर community को benefit
- India में Biological Diversity Act 2002`,
    },
  ],
  mcqs: [
    {
      question: 'WTO की स्थापना कब हुई?',
      options: ['1967', '1990', '1995', '2000'],
      answer: 2,
      explanation: 'WTO (World Trade Organization) की स्थापना 1 January 1995 को हुई, जिसने GATT की जगह ली।',
    },
    {
      question: 'TRIPS किसका भाग है?',
      options: ['WIPO', 'WTO', 'UN', 'World Bank'],
      answer: 1,
      explanation: 'TRIPS (Trade Related Aspects of Intellectual Property Rights) WTO समझौते का भाग है।',
    },
    {
      question: 'Patent की अवधि कितनी होती है?',
      options: ['10 वर्ष', '15 वर्ष', '20 वर्ष', '25 वर्ष'],
      answer: 2,
      explanation: 'Patent की अवधि 20 वर्ष होती है।',
    },
    {
      question: 'TKDL का पूरा नाम है:',
      options: ['Traditional Knowledge Digital Library', 'Technical Knowledge Data Library', 'Traditional Knowledge Development Laboratory', 'Trade Knowledge Digital Library'],
      answer: 0,
      explanation: 'TKDL = Traditional Knowledge Digital Library - biopiracy रोकने के लिए India ने बनाया।',
    },
    {
      question: 'WIPO की स्थापना कब हुई?',
      options: ['1945', '1967', '1995', '2002'],
      answer: 1,
      explanation: 'WIPO की स्थापना 1967 में हुई। यह UN का specialized agency है।',
    },
    {
      question: 'Turmeric Patent किस देश ने file किया था?',
      options: ['UK', 'Germany', 'USA', 'Japan'],
      answer: 2,
      explanation: 'University of Mississippi (USA) ने Turmeric का wound healing property के लिए patent file किया था जिसे India ने challenge किया।',
    },
    {
      question: 'Indian Patent Act किस वर्ष पारित हुआ?',
      options: ['1947', '1960', '1970', '1980'],
      answer: 2,
      explanation: 'Indian Patent Act 1970 में पारित हुआ।',
    },
    {
      question: 'GI का पूरा नाम है:',
      options: ['General Index', 'Geographical Indication', 'Genetic Information', 'Green Index'],
      answer: 1,
      explanation: 'GI = Geographical Indication - किसी क्षेत्र विशेष के उत्पाद की पहचान। जैसे: Basmati Rice, Darjeeling Tea।',
    },
  ],
  pyqs: [
    {
      year: '2023',
      question: 'IPR क्या है? WTO और TRIPS की भूमिका का वर्णन करें।',
      marks: 10,
      type: '10mark',
    },
    {
      year: '2022',
      question: 'Biopiracy क्या है? भारत के TKDL का वर्णन करें।',
      marks: 5,
      type: '5mark',
    },
    {
      year: '2023',
      question: 'भारतीय Patent Act 1970 और इसके amendments का वर्णन करें।',
      marks: 10,
      type: '10mark',
    },
    {
      year: '2021',
      question: 'WIPO क्या है? इसके कार्यों का वर्णन करें।',
      marks: 5,
      type: '5mark',
    },
    {
      year: '2022',
      question: 'Traditional Knowledge की सुरक्षा क्यों जरूरी है?',
      marks: 2,
      type: '2mark',
    },
  ],
  shortNotes: [
    {
      title: 'Biopiracy (जैव-चोरी)',
      content: 'विकसित देशों द्वारा विकासशील देशों के पारंपरिक ज्ञान और जैव संसाधनों का अनुचित दोहन। उदाहरण: Turmeric patent (USA), Neem patent (EPO), Basmati patent (RiceTec)। TKDL इसे रोकने का भारत का प्रयास।',
    },
    {
      title: 'TRIPS Agreement',
      content: '1994 में WTO का भाग। IP rights के minimum standards: Patents 20 years, Copyright 50 years, Trademarks 7 years। India ने 2005 में compliance के लिए Patent Act में amendment किया।',
    },
  ],
  longQuestions: [
    {
      question: 'IPR क्या है? TRIPS और WIPO के संदर्भ में इसका महत्व बताइए।',
      marks: 10,
      answer: `**IPR (Intellectual Property Rights)**

**परिचय:** मानव बुद्धि द्वारा निर्मित रचनाओं पर कानूनी अधिकार।

**IPR के प्रकार:**
1. Patents - आविष्कारों पर 20 वर्ष
2. Trademarks - ब्रांड पहचान
3. Copyrights - साहित्य/कला
4. Geographical Indications - क्षेत्र विशेष उत्पाद

**WTO और TRIPS:**
- WTO - 1995, Geneva
- TRIPS - trade से जुड़े IP rights के मानक
- Compulsory licensing का प्रावधान

**WIPO:**
- 1967, UN agency
- IP treaties administer करती है
- Traditional Knowledge protection

**India के लिए महत्व:**
- TKDL - biopiracy रोकना
- Section 3(d) - evergreening रोकना
- GI Tags - Basmati, Darjeeling Tea की सुरक्षा`,
    },
  ],
  vivaQuestions: [
    'WTO का full form क्या है?',
    'TRIPS क्या है?',
    'Patent की अवधि कितनी होती है?',
    'Biopiracy के कोई दो उदाहरण दीजिए।',
    'TKDL क्या है और इसे किसने बनाया?',
    'Section 3(d) क्या है?',
    'GI tag का एक उदाहरण दीजिए।',
    'WIPO कब स्थापित हुई?',
  ],
  flashcards: [
    { front: 'WTO की स्थापना', back: '1 January 1995, Geneva' },
    { front: 'WIPO की स्थापना', back: '1967, UN agency, Geneva' },
    { front: 'Patent अवधि', back: '20 वर्ष' },
    { front: 'TKDL', back: 'Traditional Knowledge Digital Library - India, 2001' },
    { front: 'TRIPS का अर्थ', back: 'Trade Related Aspects of Intellectual Property Rights' },
    { front: 'Biopiracy - Turmeric', back: 'USA (Mississippi Univ.) ने patent - India ने challenge किया' },
    { front: 'Section 3(d) - India', back: 'Evergreening patent रोकता है' },
    { front: 'GI Tag उदाहरण', back: 'Basmati Rice, Darjeeling Tea, Mysore Silk' },
  ],
  mnemonics: [
    {
      topic: 'IPR के प्रकार',
      trick: 'PCT GIT',
      explanation: 'P=Patent, C=Copyright, T=Trademark, G=Geographical Indication, I=Industrial Design, T=Trade Secret — "PCT GIT"',
    },
  ],
  tables: [
    {
      title: 'WTO vs WIPO',
      headers: ['Factor', 'WTO', 'WIPO'],
      rows: [
        ['स्थापना', '1995', '1967'],
        ['Parent body', 'स्वतंत्र', 'United Nations'],
        ['Focus', 'Trade + IP', 'IP only'],
        ['Members', '164 countries', '193 countries'],
        ['HQ', 'Geneva', 'Geneva'],
        ['Role', 'TRIPS administers', 'Global IP system'],
      ],
    },
  ],
};

export default unit5;
