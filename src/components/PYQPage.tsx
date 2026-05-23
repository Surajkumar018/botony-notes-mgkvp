import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PYQ } from '../types';

export default function PYQPage() {
  const { darkMode, units } = useApp();
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [selectedMarks, setSelectedMarks] = useState<'all' | '2mark' | '5mark' | '10mark'>('all');
  const [expandedIdx, setExpandedIdx] = useState<string | null>(null);

  const allPYQs = units.flatMap(u =>
    u.pyqs.map(q => ({ ...q, unitId: u.id, unitTitle: u.title }))
  );

  const filtered = allPYQs.filter(q => {
    const unitMatch = selectedUnit === 'all' || q.unitId === selectedUnit;
    const markMatch = selectedMarks === 'all' || q.type === selectedMarks;
    return unitMatch && markMatch;
  });

  const markBadge = (type: PYQ['type']) => {
    const map = {
      '2mark': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
      '5mark': 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
      '10mark': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
    };
    return map[type];
  };

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <FileText size={22} className="text-orange-500" />
        <div>
          <h1 className={`text-xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>PYQ Analysis</h1>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>पिछले वर्षों के प्रश्न (2020-2023)</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-5">
        <div>
          <p className={`text-xs mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Unit</p>
          <div className="flex flex-wrap gap-1.5">
            {(['all', ...units.map(u => u.id)] as const).map(v => (
              <button
                key={v}
                onClick={() => setSelectedUnit(v as typeof selectedUnit)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  selectedUnit === v
                    ? 'bg-orange-500 text-white'
                    : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {v === 'all' ? 'All' : `Unit ${v}`}
              </button>
            ))}
          </div>
        </div>

        <div className="ml-0 md:ml-4">
          <p className={`text-xs mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Marks</p>
          <div className="flex gap-1.5">
            {(['all', '2mark', '5mark', '10mark'] as const).map(v => (
              <button
                key={v}
                onClick={() => setSelectedMarks(v)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  selectedMarks === v
                    ? 'bg-orange-500 text-white'
                    : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {v === 'all' ? 'All' : v === '2mark' ? '2 Marks' : v === '5mark' ? '5 Marks' : '10 Marks'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className={`text-xs mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        {filtered.length} questions found
      </p>

      <div className="space-y-2.5">
        {filtered.map((q, i) => {
          const key = `${q.unitId}-${i}`;
          const expanded = expandedIdx === key;
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              className={`rounded-xl border overflow-hidden ${
                darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
              } shadow-sm`}
            >
              <button
                onClick={() => setExpandedIdx(expanded ? null : key)}
                className={`w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors ${
                  darkMode ? 'hover:bg-gray-750' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center flex-wrap gap-2 mb-1.5">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${markBadge(q.type)}`}>
                      {q.marks} Marks
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>
                      {q.year}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>
                      Unit {q.unitId}
                    </span>
                  </div>
                  <p className={`text-sm font-medium leading-snug ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                    {q.question}
                  </p>
                </div>
                {expanded ? <ChevronUp size={16} className="mt-1 flex-shrink-0 text-gray-400" /> : <ChevronDown size={16} className="mt-1 flex-shrink-0 text-gray-400" />}
              </button>

              {expanded && q.answer && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  className={`px-4 pb-4 ${darkMode ? 'border-t border-gray-700' : 'border-t border-gray-100'}`}
                >
                  <div className={`mt-3 p-3 rounded-lg ${darkMode ? 'bg-green-900/20 border border-green-800/40' : 'bg-green-50 border border-green-200'}`}>
                    <p className={`text-xs font-semibold mb-1 ${darkMode ? 'text-green-400' : 'text-green-700'}`}>
                      Model Answer:
                    </p>
                    <p className={`text-sm whitespace-pre-line ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {q.answer}
                    </p>
                  </div>
                </motion.div>
              )}

              {expanded && !q.answer && (
                <div className={`px-4 pb-4 ${darkMode ? 'border-t border-gray-700' : 'border-t border-gray-100'}`}>
                  <p className={`mt-3 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Notes section में इस unit का विस्तृत उत्तर पढ़ें।
                  </p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Exam Tips */}
      <div className={`mt-6 p-5 rounded-xl ${darkMode ? 'bg-orange-900/20 border border-orange-800/40' : 'bg-orange-50 border border-orange-200'}`}>
        <h3 className={`font-bold text-sm mb-3 ${darkMode ? 'text-orange-300' : 'text-orange-800'}`}>
          MGKVP Exam Analysis (2020-2023)
        </h3>
        <div className="space-y-2">
          {[
            { unit: 'Unit I', topic: 'Vavilov\'s Centres', freq: 'हर साल (100%)', marks: '10' },
            { unit: 'Unit II', topic: 'Botanical Names (Cereals/Spices)', freq: 'अक्सर (90%)', marks: '10' },
            { unit: 'Unit IV', topic: 'Hydroponics Methods', freq: 'अक्सर (85%)', marks: '10' },
            { unit: 'Unit V', topic: 'IPR, TRIPS, WTO', freq: 'अक्सर (85%)', marks: '10' },
            { unit: 'Unit VII', topic: '11 Medicinal Plants', freq: 'हर साल (100%)', marks: '10' },
            { unit: 'Unit VIII', topic: 'Phytoremediation', freq: 'अक्सर (80%)', marks: '5-10' },
          ].map((row, i) => (
            <div key={i} className={`flex items-center gap-2 text-xs ${darkMode ? 'text-orange-200' : 'text-orange-700'}`}>
              <span className="font-bold w-16 flex-shrink-0">{row.unit}</span>
              <span className="flex-1">{row.topic}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${darkMode ? 'bg-orange-900/40' : 'bg-orange-100'}`}>{row.freq}</span>
              <span className="font-bold text-xs">{row.marks}M</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
