import { motion } from 'framer-motion';
import { Clock, Star, Zap, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';

const revisionData = [
  {
    unit: 1,
    title: 'Centres of Diversity',
    color: 'border-l-green-500',
    bg: 'bg-green-50 dark:bg-green-900/10',
    points: [
      'Vavilov के 8 centres: Chinese, Hindustani, Central Asiatic, Near Eastern, Mediterranean, Abyssinian, South Mexican, South American',
      'Rice → Hindustani, Maize → South Mexican, Coffee → Abyssinian, Potato → South American',
      'Sustainable development → Brundtland Commission 1987 → "वर्तमान + भविष्य की जरूरतें"',
      'NBPGR, New Delhi — plant genetic resources',
    ],
  },
  {
    unit: 2,
    title: 'Crops & Beverages',
    color: 'border-l-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-900/10',
    points: [
      'Wheat = Triticum aestivum | Rice = Oryza sativa | Maize = Zea mays [Family: Poaceae]',
      'Ragi = Eleusine coracana (highest Calcium) | Jowar = Sorghum bicolor | Bajra = Pennisetum glaucum',
      'Tea = Camellia sinensis (Theaceae) | Coffee = Coffea arabica (Rubiaceae) | Cocoa = Theobroma cacao (Malvaceae)',
      'King of Spices = Black Pepper (Piper nigrum) | Queen = Cardamom (Elettaria cardamomum)',
      '2023 = International Year of Millets',
    ],
  },
  {
    unit: 3,
    title: 'Economic Uses',
    color: 'border-l-orange-500',
    bg: 'bg-orange-50 dark:bg-orange-900/10',
    points: [
      'Teak = Tectona grandis (Lamiaceae) — दीमक resistant hardwood',
      'Sandalwood = Santalum album (Santalaceae)',
      'Sugarcane = Saccharum officinarum (Poaceae) — Stem used',
      'Jatropha = J. curcas (Euphorbiaceae) — Biodiesel, 38-40% seed oil',
      'Mustard = Brassica juncea | Groundnut = Arachis hypogaea (Fabaceae)',
    ],
  },
  {
    unit: 4,
    title: 'Greenhouse & Hydroponics',
    color: 'border-l-teal-500',
    bg: 'bg-teal-50 dark:bg-teal-900/10',
    points: [
      'Greenhouse: नियंत्रित Temperature (15-25°C), Humidity (60-80%)',
      'Rose = Rosa hybrida (Rosaceae) | Gladiolus = G. grandiflorus (Iridaceae)',
      'Hydroponics = बिना मिट्टी, nutrient solution में | pH 5.5-6.5',
      'Methods: NFT (Nutrient Film), DWC (Deep Water), Aeroponics (mist spray)',
      'Crops: Tomato, Cucumber, Lettuce, Spinach',
    ],
  },
  {
    unit: 5,
    title: 'Patents & IPR',
    color: 'border-l-red-500',
    bg: 'bg-red-50 dark:bg-red-900/10',
    points: [
      'WTO = 1995, Geneva | WIPO = 1967, UN agency',
      'TRIPS = Trade Related Intellectual Property Rights (WTO part)',
      'Patent duration = 20 years',
      'TKDL = Traditional Knowledge Digital Library (India, 2001, CSIR)',
      'Biopiracy: Turmeric (USA), Neem (EPO), Basmati (RiceTec)',
    ],
  },
  {
    unit: 6,
    title: 'Ethnobotany & AYUSH',
    color: 'border-l-purple-500',
    bg: 'bg-purple-50 dark:bg-purple-900/10',
    points: [
      'Ethnobotany father = Harshberger 1896',
      'AYUSH = Ayurveda, Yoga, Unani, Siddha, Homeopathy',
      'Ayurveda → Tridosha: Vata, Pitta, Kapha | Charaka Samhita',
      'Siddha → Tamil Nadu, Pancha Bhuta | Unani → Hippocrates, 4 Humors',
      'CIMAP = Lucknow, CSIR, 1959 — Medicinal & Aromatic plants',
    ],
  },
  {
    unit: 7,
    title: '11 Medicinal Plants ⭐',
    color: 'border-l-pink-500',
    bg: 'bg-pink-50 dark:bg-pink-900/10',
    points: [
      '★ Vinca rosea = Catharanthus roseus (Apocynaceae) → Vincristine + Vinblastine [ANTI-CANCER]',
      '★ Neem = Azadirachta indica (Meliaceae) → Azadirachtin [biopesticide]',
      '★ Amla = Emblica officinalis (Phyllanthaceae) → Vitamin C (600-700mg) [Rasayana]',
      '★ Tulsi = Ocimum sanctum (Lamiaceae) → Eugenol [Adaptogen]',
      'Adhatoda vasica (Acanthaceae) → Vasicine [Asthma]',
      'Datura metel (Solanaceae) → Hyoscine/Scopolamine [TOXIC]',
      'Eclipta alba (Asteraceae) → Liver tonic | Phyllanthus amarus → Hepatoprotective',
      'Ricinus communis (Euphorbiaceae) → Castor oil [Purgative]',
      'Zingiber officinale (Zingiberaceae) → Gingerol [Anti-inflammatory]',
    ],
  },
  {
    unit: 8,
    title: 'Environmental Uses',
    color: 'border-l-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-900/10',
    points: [
      'Biofertilizer N₂ fixation: Rhizobium (Legumes), Azotobacter (free), Azolla+Anabaena',
      'Mycorrhiza → Phosphorus uptake | PSB → Phosphate solubilizing',
      'Lichen = Air pollution का BEST bioindicator (SO₂ sensitive)',
      'Phytoremediation: Sunflower → Uranium/Lead (Chernobyl!)',
      'Biopesticide: Azadirachtin (Neem), Pyrethrin (Chrysanthemum), Nicotine (Tobacco)',
      'Green manure: Dhaincha = Sesbania aculeata (Fabaceae)',
    ],
  },
];

export default function LastNightRevision() {
  const { darkMode } = useApp();

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-2 mb-2">
        <Clock size={22} className="text-red-500" />
        <h1 className={`text-xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>Last Night Revision</h1>
      </div>
      <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        परीक्षा से पहले की रात — सभी units का quick revision
      </p>

      {/* Warning Banner */}
      <div className={`rounded-xl p-4 mb-6 ${darkMode ? 'bg-red-900/20 border border-red-800/40' : 'bg-red-50 border border-red-200'}`}>
        <div className="flex items-center gap-2 mb-2">
          <Zap size={16} className="text-red-500" />
          <p className={`font-bold text-sm ${darkMode ? 'text-red-300' : 'text-red-700'}`}>Most Important for MGKVP Exam:</p>
        </div>
        <ul className={`text-sm space-y-1 ${darkMode ? 'text-red-200' : 'text-red-700'}`}>
          <li>★ Vinca rosea → Vincristine/Vinblastine (Anti-cancer) — MUST KNOW</li>
          <li>★ Vavilov के 8 Centres of Diversity — 10 marks long question</li>
          <li>★ 11 Medicinal plants botanical names + families — TABLE बनाएं</li>
          <li>★ Hydroponics methods (NFT, DWC, Aeroponics)</li>
          <li>★ WTO 1995, WIPO 1967, Patent = 20 years</li>
        </ul>
      </div>

      {/* Units */}
      <div className="space-y-3">
        {revisionData.map((unit, i) => (
          <motion.div
            key={unit.unit}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-xl border-l-4 ${unit.color} ${unit.bg} ${
              darkMode ? 'border border-gray-700' : 'border border-gray-200'
            } p-4`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-white text-gray-600'} border`}>
                Unit {unit.unit}
              </span>
              <h3 className={`font-bold text-sm ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                {unit.title}
              </h3>
            </div>
            <ul className="space-y-1.5">
              {unit.points.map((pt, j) => (
                <li key={j} className={`text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'} flex items-start gap-2`}>
                  <span className={`flex-shrink-0 mt-0.5 ${pt.startsWith('★') ? 'text-yellow-500' : 'text-green-500'}`}>
                    {pt.startsWith('★') ? '' : '•'}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className={`mt-6 p-4 rounded-xl text-center ${darkMode ? 'bg-green-900/20 border border-green-800/40' : 'bg-green-50 border border-green-200'}`}>
        <BookOpen size={24} className="text-green-500 mx-auto mb-2" />
        <p className={`font-bold text-sm ${darkMode ? 'text-green-300' : 'text-green-700'}`}>
          All the best for your MGKVP Exam!
        </p>
        <p className={`text-xs mt-1 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
          परीक्षा में सफलता की शुभकामनाएं!
        </p>
      </div>
    </div>
  );
}
