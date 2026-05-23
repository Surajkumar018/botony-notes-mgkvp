import { motion } from 'framer-motion';
import {
  BookOpen, Brain, Layers, FileText, Star, Clock, Target,
  TrendingUp, Award, Zap, Users, ChevronRight, FlaskConical
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const featureCards = [
  {
    icon: Brain,
    title: 'MCQ Practice',
    hindiTitle: 'बहुविकल्पीय प्रश्न',
    desc: 'Unit-wise MCQs with answers',
    view: 'mcq' as const,
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    count: '80+ MCQs',
  },
  {
    icon: Layers,
    title: 'Flashcards',
    hindiTitle: 'फ्लैशकार्ड्स',
    desc: 'Quick memory revision',
    view: 'flashcards' as const,
    color: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    count: '80+ Cards',
  },
  {
    icon: FileText,
    title: 'PYQ Analysis',
    hindiTitle: 'पिछले वर्ष के प्रश्न',
    desc: 'Previous Year Question Papers',
    view: 'pyq' as const,
    color: 'from-orange-500 to-orange-600',
    bg: 'bg-orange-50 dark:bg-orange-900/20',
    count: '40+ PYQs',
  },
  {
    icon: FlaskConical,
    title: 'Scientific Names',
    hindiTitle: 'वैज्ञानिक नाम',
    desc: 'Botanical names practice test',
    view: 'scientific-names' as const,
    color: 'from-purple-500 to-purple-600',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    count: '50+ Plants',
  },
  {
    icon: Clock,
    title: 'Last Night Revision',
    hindiTitle: 'अंतिम रात की रिवीजन',
    desc: 'Quick 1-hour revision guide',
    view: 'last-night' as const,
    color: 'from-red-500 to-red-600',
    bg: 'bg-red-50 dark:bg-red-900/20',
    count: '8 Units',
  },
  {
    icon: Star,
    title: 'Guess Paper 2026',
    hindiTitle: 'गेस पेपर 2026',
    desc: 'Expected questions for 2026 exam',
    view: 'guess-paper' as const,
    color: 'from-yellow-500 to-yellow-600',
    bg: 'bg-yellow-50 dark:bg-yellow-900/20',
    count: 'Hot Topics',
  },
];

const unitColors = [
  'border-l-green-500 bg-green-50 dark:bg-green-900/10',
  'border-l-blue-500 bg-blue-50 dark:bg-blue-900/10',
  'border-l-orange-500 bg-orange-50 dark:bg-orange-900/10',
  'border-l-teal-500 bg-teal-50 dark:bg-teal-900/10',
  'border-l-red-500 bg-red-50 dark:bg-red-900/10',
  'border-l-purple-500 bg-purple-50 dark:bg-purple-900/10',
  'border-l-pink-500 bg-pink-50 dark:bg-pink-900/10',
  'border-l-amber-500 bg-amber-50 dark:bg-amber-900/10',
];

export default function Dashboard() {
  const { darkMode, units, setSelectedUnit, setCurrentView, progress } = useApp();

  const totalProgress = Math.round(
    Object.values(progress).reduce((a, b) => a + b, 0) / (units.length * 100) * 100
  );

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-2xl overflow-hidden ${darkMode ? 'bg-gradient-to-br from-green-900 to-green-800' : 'bg-gradient-to-br from-green-600 to-green-500'} text-white`}
      >
        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-white/20 rounded-lg px-3 py-1 text-xs font-medium">
                  B.Sc. Second Year • Semester IV
                </div>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold leading-tight">
                Plant Resource Utilization
              </h1>
              <p className="text-green-100 text-sm mt-1">
                पादप संसाधन उपयोग • Course Code: B040404TM
              </p>
              <p className="text-green-200 text-xs mt-2">
                Mahatma Gandhi Kashi Vidyapith (MGKVP)
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative w-20 h-20">
                <svg viewBox="0 0 80 80" className="transform -rotate-90">
                  <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
                  <circle
                    cx="40" cy="40" r="32" fill="none"
                    stroke="white" strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 32}`}
                    strokeDashoffset={`${2 * Math.PI * 32 * (1 - totalProgress / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold">{totalProgress}%</span>
                </div>
              </div>
              <p className="text-xs text-green-100 mt-1">Overall Progress</p>
            </div>
          </div>
        </div>
        <div className={`px-6 py-3 ${darkMode ? 'bg-black/20' : 'bg-black/10'} flex flex-wrap gap-4 text-sm`}>
          {[
            { icon: BookOpen, label: '8 Units' },
            { icon: Brain, label: '80+ MCQs' },
            { icon: Layers, label: '80+ Flashcards' },
            { icon: Award, label: 'PYQ 2020-23' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-1.5 text-green-100">
              <Icon size={14} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Feature cards */}
      <div>
        <h2 className={`text-lg font-bold mb-3 ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
          Exam Tools
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {featureCards.map(({ icon: Icon, title, hindiTitle, desc, view, color, bg, count }, i) => (
            <motion.button
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setCurrentView(view)}
              className={`text-left p-4 rounded-xl border ${
                darkMode ? 'border-gray-700 hover:border-gray-600 bg-gray-800 hover:bg-gray-750' : `${bg} border-gray-200 hover:border-gray-300`
              } transition-all hover:shadow-md group`}
            >
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <Icon size={18} className="text-white" />
              </div>
              <p className={`font-semibold text-sm ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>{title}</p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} mt-0.5`}>{hindiTitle}</p>
              <p className={`text-xs mt-1 ${darkMode ? 'text-green-400' : 'text-green-600'} font-medium`}>{count}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Units Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className={`text-lg font-bold ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
            All Units
          </h2>
          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{units.length} Units</span>
        </div>
        <div className="space-y-2">
          {units.map((unit, i) => {
            const prog = progress[unit.id] || 0;
            return (
              <motion.button
                key={unit.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => {
                  setSelectedUnit(unit);
                  setCurrentView('unit');
                }}
                className={`w-full text-left p-4 rounded-xl border-l-4 ${unitColors[i]} ${
                  darkMode ? 'border border-gray-700 hover:border-gray-600' : 'border border-gray-200 hover:border-gray-300'
                } transition-all hover:shadow-md group`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-white text-gray-600'} border`}>
                        Unit {unit.id}
                      </span>
                      {prog > 0 && (
                        <span className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'}`}>{prog}% done</span>
                      )}
                    </div>
                    <p className={`font-semibold text-sm mt-1.5 ${darkMode ? 'text-gray-100' : 'text-gray-800'} group-hover:text-green-600 transition-colors leading-tight`}>
                      {unit.title.replace(/^UNIT-[IVX]+:\s*/, '')}
                    </p>
                    <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {unit.topics.length} topics • {unit.mcqs.length} MCQs • {unit.flashcards.length} flashcards
                    </p>
                    {prog > 0 && (
                      <div className={`mt-2 h-1 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                        <div
                          className="h-1 rounded-full bg-green-500 transition-all"
                          style={{ width: `${prog}%` }}
                        />
                      </div>
                    )}
                  </div>
                  <ChevronRight size={18} className={`mt-1 flex-shrink-0 ${darkMode ? 'text-gray-500' : 'text-gray-400'} group-hover:text-green-600 transition-colors`} />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Exam Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className={`rounded-xl p-5 ${darkMode ? 'bg-amber-900/20 border border-amber-800/40' : 'bg-amber-50 border border-amber-200'}`}
      >
        <div className="flex items-center gap-2 mb-3">
          <Zap size={18} className="text-amber-500" />
          <h3 className={`font-bold text-sm ${darkMode ? 'text-amber-300' : 'text-amber-800'}`}>
            Exam Strategy for MGKVP 2026
          </h3>
        </div>
        <ul className={`text-sm space-y-1.5 ${darkMode ? 'text-amber-200' : 'text-amber-700'}`}>
          <li>★ Unit VII (Medicinal Plants) से हर साल 10 marks के प्रश्न आते हैं</li>
          <li>★ Botanical names + Family + Part used + Uses जरूर याद करें</li>
          <li>★ Vinca rosea (Vincristine/Vinblastine) बहुत important है</li>
          <li>★ Unit I (Vavilov's centres) और Unit IV (Hydroponics) से long questions</li>
          <li>★ PYQ section में जरूर देखें — repeated questions की high probability</li>
        </ul>
      </motion.div>
    </div>
  );
}
