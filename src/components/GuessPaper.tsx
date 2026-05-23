import { motion } from 'framer-motion';
import { Star, TrendingUp, AlertCircle, Flame } from 'lucide-react';
import { useApp } from '../context/AppContext';

const guessQuestions = {
  longQ: [
    {
      unit: 'Unit I',
      q: 'Vavilov के 8 विविधता केन्द्रों का विस्तारपूर्वक वर्णन करें एवं उनका महत्व बताइए।',
      probability: 95,
      marks: 10,
      tip: 'Table में 8 centres, क्षेत्र, प्रमुख फसलें लिखें। हर बार आता है।'
    },
    {
      unit: 'Unit II',
      q: 'प्रमुख अनाजों (Cereals) के Botanical name, Family, Part used और आर्थिक महत्व का वर्णन करें।',
      probability: 88,
      marks: 10,
      tip: 'Wheat, Rice, Maize, Jowar, Bajra, Ragi की Table बनाएं।'
    },
    {
      unit: 'Unit IV',
      q: 'Hydroponics क्या है? इसके विभिन्न methods एवं commercial crops का वर्णन करें।',
      probability: 90,
      marks: 10,
      tip: 'NFT, DWC, Aeroponics explain करें। Tomato, Cucumber examples।'
    },
    {
      unit: 'Unit V',
      q: 'IPR क्या है? WTO, TRIPS एवं WIPO की भूमिका का वर्णन करें।',
      probability: 85,
      marks: 10,
      tip: 'Biopiracy examples जरूर लिखें — Turmeric, Neem, Basmati।'
    },
    {
      unit: 'Unit VII',
      q: 'किन्हीं पाँच औषधीय पौधों का Botanical name, Family, Part used, Active compound एवं Medicinal uses लिखें।',
      probability: 98,
      marks: 10,
      tip: 'Vinca rosea MUST — Vincristine/Vinblastine। Table format में लिखें।'
    },
    {
      unit: 'Unit VIII',
      q: 'Phytoremediation क्या है? इसके types एवं plants का उदाहरण सहित वर्णन करें।',
      probability: 82,
      marks: 10,
      tip: 'Sunflower - Chernobyl nuclear waste example जरूर लिखें।'
    },
    {
      unit: 'Unit VII',
      q: 'Azadirachta indica (Neem) की आर्थिक एवं औषधीय उपयोगिता का विस्तृत वर्णन करें।',
      probability: 80,
      marks: 10,
      tip: 'Azadirachtin, Neem patent EPO, biopesticide, all parts.'
    },
    {
      unit: 'Unit VI',
      q: 'Ayurveda, Siddha एवं Unani चिकित्सा पद्धतियों का तुलनात्मक वर्णन करें।',
      probability: 75,
      marks: 10,
      tip: 'Table format में comparison बनाएं। AYUSH का full form।'
    },
  ],
  shortNotes: [
    { q: 'Sustainable Development', unit: 1, prob: 90 },
    { q: 'Pseudocereals', unit: 2, prob: 85 },
    { q: 'Greenhouse cultivation of Rose', unit: 4, prob: 90 },
    { q: 'Biopiracy', unit: 5, prob: 88 },
    { q: 'CIMAP', unit: 6, prob: 85 },
    { q: 'Tulsi (Ocimum sanctum)', unit: 7, prob: 90 },
    { q: 'Biofertilizers', unit: 8, prob: 85 },
    { q: 'Phytoremediation', unit: 8, prob: 88 },
    { q: 'Lichen as bioindicator', unit: 8, prob: 82 },
    { q: 'Biopesticides from plants', unit: 8, prob: 80 },
  ],
  twoMarks: [
    { q: 'Vavilov के Centres of Diversity', unit: 1 },
    { q: 'Sustainable Development definition', unit: 1 },
    { q: 'Millets के उदाहरण', unit: 2 },
    { q: 'Pseudocereals क्या हैं?', unit: 2 },
    { q: 'Essential oil और Edible oil में अंतर', unit: 3 },
    { q: 'Hydroponics में NFT क्या है?', unit: 4 },
    { q: 'Patent की अवधि', unit: 5 },
    { q: 'AYUSH full form', unit: 6 },
    { q: 'Vincristine किस plant से?', unit: 7 },
    { q: 'Azadirachtin किस plant से?', unit: 7 },
    { q: 'Lichen किसका bioindicator है?', unit: 8 },
    { q: 'Azolla में N₂ fixation कैसे होता है?', unit: 8 },
  ],
};

export default function GuessPaper() {
  const { darkMode } = useApp();

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-2 mb-2">
        <Star size={22} className="text-yellow-500" fill="currentColor" />
        <h1 className={`text-xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
          Guess Paper 2026
        </h1>
      </div>
      <p className={`text-sm mb-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        MGKVP B040404TM • Expected Questions 2026
      </p>

      {/* Disclaimer */}
      <div className={`rounded-xl p-3 mb-5 flex items-start gap-2 ${darkMode ? 'bg-yellow-900/20 border border-yellow-800/40' : 'bg-yellow-50 border border-yellow-200'}`}>
        <AlertCircle size={14} className="text-yellow-500 flex-shrink-0 mt-0.5" />
        <p className={`text-xs ${darkMode ? 'text-yellow-200' : 'text-yellow-700'}`}>
          यह PYQ analysis और topic frequency पर आधारित estimate है। सभी units पढ़ें।
        </p>
      </div>

      {/* Long Questions */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Flame size={16} className="text-red-500" />
          <h2 className={`font-bold text-base ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
            Long Questions (10 Marks)
          </h2>
        </div>
        <div className="space-y-3">
          {guessQuestions.longQ.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-xl p-4 border ${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              } shadow-sm`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    darkMode ? 'bg-red-900/40 text-red-400' : 'bg-red-100 text-red-700'
                  }`}>
                    {item.marks} Marks
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {item.unit}
                  </span>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <TrendingUp size={12} className={item.probability >= 90 ? 'text-green-500' : 'text-yellow-500'} />
                  <span className={`text-xs font-bold ${item.probability >= 90 ? 'text-green-500' : 'text-yellow-500'}`}>
                    {item.probability}%
                  </span>
                </div>
              </div>
              <p className={`text-sm font-medium leading-snug mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                {item.q}
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} italic`}>
                💡 {item.tip}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Short Notes */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Star size={16} className="text-orange-500" />
          <h2 className={`font-bold text-base ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
            Short Notes (5 Marks)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {guessQuestions.shortNotes.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              className={`rounded-xl p-3.5 border ${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              } flex items-center justify-between`}
            >
              <div>
                <p className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{item.q}</p>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Unit {item.unit}</p>
              </div>
              <div className={`text-xs font-bold ml-2 flex-shrink-0 ${item.prob >= 88 ? 'text-green-500' : 'text-yellow-500'}`}>
                {item.prob}%
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 2 Mark Questions */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Star size={16} className="text-blue-500" />
          <h2 className={`font-bold text-base ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
            Very Short Questions (2 Marks)
          </h2>
        </div>
        <div className="space-y-2">
          {guessQuestions.twoMarks.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className={`flex items-center gap-3 p-3 rounded-lg border ${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              }`}
            >
              <span className={`text-xs font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'} w-5 flex-shrink-0`}>
                {i + 1}.
              </span>
              <p className={`text-sm flex-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{item.q}</p>
              <span className={`text-xs ${darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'} px-2 py-0.5 rounded-full flex-shrink-0`}>
                Unit {item.unit}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Strategy Box */}
      <div className={`mt-6 p-5 rounded-xl ${darkMode ? 'bg-green-900/20 border border-green-800/40' : 'bg-green-50 border border-green-200'}`}>
        <h3 className={`font-bold text-sm mb-3 ${darkMode ? 'text-green-300' : 'text-green-800'}`}>
          Exam Preparation Strategy (MGKVP 2026)
        </h3>
        <div className="space-y-2">
          {[
            { step: '1', text: 'Unit VII के 11 medicinal plants की table याद करें — सर्वाधिक marks' },
            { step: '2', text: 'Botanical names + Family + Part used + Active compound — हर plant के लिए' },
            { step: '3', text: 'Vavilov\'s 8 centres, Hydroponics methods, WTO/TRIPS — long questions' },
            { step: '4', text: 'Flashcards से daily revision करें' },
            { step: '5', text: 'PYQ section में repeated questions को priority दें' },
          ].map(({ step, text }) => (
            <div key={step} className={`flex items-start gap-2 text-sm ${darkMode ? 'text-green-200' : 'text-green-700'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${darkMode ? 'bg-green-800 text-green-300' : 'bg-green-200 text-green-800'}`}>
                {step}
              </span>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
