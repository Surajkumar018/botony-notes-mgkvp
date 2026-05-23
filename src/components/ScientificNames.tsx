import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Check, X, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BotanicalName } from '../types';

export default function ScientificNames() {
  const { darkMode, units } = useApp();
  const [mode, setMode] = useState<'quiz' | 'table'>('table');
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [plants, setPlants] = useState<BotanicalName[]>([]);
  const [quizStarted, setQuizStarted] = useState(false);

  const allBotanical = units.flatMap(u => u.botanicalNames || []);
  const unitBotanical = selectedUnit === 'all' ? allBotanical : (units.find(u => u.id === selectedUnit)?.botanicalNames || []);

  const startQuiz = () => {
    const shuffled = [...unitBotanical].sort(() => Math.random() - 0.5);
    setPlants(shuffled);
    setCurrentIdx(0);
    setInputVal('');
    setChecked(false);
    setScore(0);
    setTotal(0);
    setQuizStarted(true);
  };

  const checkAnswer = () => {
    setChecked(true);
    setTotal(t => t + 1);
    const correct = plants[currentIdx].botanicalName.toLowerCase();
    if (inputVal.trim().toLowerCase().includes(correct.split(' ')[0].toLowerCase())) {
      setScore(s => s + 1);
    }
  };

  const nextQ = () => {
    if (currentIdx < plants.length - 1) {
      setCurrentIdx(i => i + 1);
      setInputVal('');
      setChecked(false);
    } else {
      setQuizStarted(false);
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <FlaskConical size={22} className="text-purple-500" />
        <h1 className={`text-xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>Scientific Names</h1>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMode('table')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            mode === 'table'
              ? 'bg-purple-600 text-white'
              : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Reference Table
        </button>
        <button
          onClick={() => setMode('quiz')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            mode === 'quiz'
              ? 'bg-purple-600 text-white'
              : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Quiz Mode
        </button>
      </div>

      {/* Unit selector */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {(['all', ...units.filter(u => u.botanicalNames && u.botanicalNames.length > 0).map(u => u.id)] as const).map(v => (
          <button
            key={String(v)}
            onClick={() => setSelectedUnit(v as typeof selectedUnit)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              selectedUnit === v
                ? 'bg-purple-600 text-white'
                : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {v === 'all' ? `All (${allBotanical.length})` : `Unit ${v} (${units.find(u => u.id === v)?.botanicalNames?.length})`}
          </button>
        ))}
      </div>

      {mode === 'table' && (
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
          <table className={`w-full text-xs ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <thead>
              <tr className={darkMode ? 'bg-gray-700' : 'bg-purple-50'}>
                {['Common Name', 'Hindi', 'Botanical Name', 'Family', 'Part Used', 'Uses'].map(h => (
                  <th key={h} className={`text-left px-3 py-2.5 font-semibold ${darkMode ? 'text-purple-300 border-b border-gray-600' : 'text-purple-800 border-b border-purple-200'}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {unitBotanical.map((bn, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.015 }}
                  className={`border-b ${darkMode ? 'border-gray-700 hover:bg-gray-700/50' : 'border-gray-100 hover:bg-purple-50/30'} transition-colors`}
                >
                  <td className={`px-3 py-2 font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{bn.commonName}</td>
                  <td className="px-3 py-2">{bn.hindiName}</td>
                  <td className={`px-3 py-2 italic font-medium ${darkMode ? 'text-purple-400' : 'text-purple-700'}`}>{bn.botanicalName}</td>
                  <td className={`px-3 py-2 ${darkMode ? 'text-green-400' : 'text-green-700'}`}>{bn.family}</td>
                  <td className="px-3 py-2">{bn.partUsed || '-'}</td>
                  <td className="px-3 py-2">{bn.uses || '-'}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {mode === 'quiz' && !quizStarted && (
        <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-sm`}>
          <p className={`text-sm mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            {unitBotanical.length} plants available for quiz.
            Type the botanical name to test your memory!
          </p>
          {total > 0 && (
            <div className="flex gap-4 mb-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-500">{score}</p>
                <p className="text-xs text-gray-500">Correct</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-500">{total}</p>
                <p className="text-xs text-gray-500">Total</p>
              </div>
            </div>
          )}
          <button
            onClick={startQuiz}
            disabled={unitBotanical.length === 0}
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-40"
          >
            <FlaskConical size={18} />
            Start Quiz
          </button>
        </div>
      )}

      {mode === 'quiz' && quizStarted && plants.length > 0 && (
        <div>
          <div className={`h-2 rounded-full mb-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
            <div
              className="h-2 rounded-full bg-purple-500 transition-all"
              style={{ width: `${(currentIdx / plants.length) * 100}%` }}
            />
          </div>

          <div className={`rounded-xl p-5 mb-4 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-sm`}>
            <p className={`text-xs mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Question {currentIdx + 1}/{plants.length}
            </p>
            <h3 className={`text-xl font-bold mb-1 ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
              {plants[currentIdx].commonName}
            </h3>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              ({plants[currentIdx].hindiName})
            </p>
            <p className={`text-xs mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Family: {plants[currentIdx].family}
            </p>
          </div>

          <div className="mb-4">
            <label className={`text-xs font-medium mb-1 block ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Botanical Name लिखिए:
            </label>
            <input
              type="text"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !checked && checkAnswer()}
              disabled={checked}
              placeholder="e.g. Ocimum sanctum"
              className={`w-full px-4 py-3 rounded-xl border text-sm ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500 focus:border-purple-500'
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-purple-400'
              } outline-none focus:ring-2 focus:ring-purple-500/20 italic transition-all`}
            />
          </div>

          <AnimatePresence>
            {checked && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-4 p-4 rounded-xl ${
                  inputVal.trim().toLowerCase().includes(plants[currentIdx].botanicalName.toLowerCase().split(' ')[0].toLowerCase())
                    ? darkMode ? 'bg-green-900/30 border border-green-700' : 'bg-green-50 border border-green-200'
                    : darkMode ? 'bg-red-900/30 border border-red-700' : 'bg-red-50 border border-red-200'
                }`}
              >
                {inputVal.trim().toLowerCase().includes(plants[currentIdx].botanicalName.toLowerCase().split(' ')[0].toLowerCase()) ? (
                  <div className="flex items-center gap-2 text-green-500">
                    <Check size={16} />
                    <span className="text-sm font-semibold">Correct!</span>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2 text-red-500 mb-1">
                      <X size={16} />
                      <span className="text-sm font-semibold">Incorrect</span>
                    </div>
                  </div>
                )}
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Correct Answer: <span className="font-bold italic">{plants[currentIdx].botanicalName}</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-3">
            {!checked ? (
              <button
                onClick={checkAnswer}
                disabled={!inputVal.trim()}
                className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-all disabled:opacity-40"
              >
                Check Answer
              </button>
            ) : (
              <button
                onClick={nextQ}
                className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-all"
              >
                {currentIdx < plants.length - 1 ? 'Next Plant' : 'Finish Quiz'}
              </button>
            )}
            <button
              onClick={() => setQuizStarted(false)}
              className={`p-3 rounded-xl border ${darkMode ? 'border-gray-700 hover:bg-gray-800 text-gray-400' : 'border-gray-200 hover:bg-gray-100 text-gray-500'} transition-all`}
            >
              <RotateCcw size={18} />
            </button>
          </div>

          <p className={`text-center text-sm mt-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Score: {score}/{total}
          </p>
        </div>
      )}
    </div>
  );
}
