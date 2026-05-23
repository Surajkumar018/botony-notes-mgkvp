import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ChevronLeft, ChevronRight, RotateCcw, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Flashcard } from '../types';

export default function Flashcards() {
  const { darkMode, units } = useApp();
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [started, setStarted] = useState(false);
  const [known, setKnown] = useState(0);
  const [unknown, setUnknown] = useState(0);

  const allCards = units.flatMap(u => u.flashcards);

  const start = () => {
    const cs = selectedUnit === 'all'
      ? allCards
      : units.find(u => u.id === selectedUnit)?.flashcards || [];
    const shuffled = [...cs].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIdx(0);
    setFlipped(false);
    setKnown(0);
    setUnknown(0);
    setStarted(true);
  };

  const handleKnown = () => {
    setKnown(k => k + 1);
    next();
  };

  const handleUnknown = () => {
    setUnknown(u => u + 1);
    next();
  };

  const next = () => {
    setFlipped(false);
    setTimeout(() => {
      if (currentIdx < cards.length - 1) setCurrentIdx(i => i + 1);
      else setStarted(false);
    }, 150);
  };

  const prev = () => {
    if (currentIdx > 0) {
      setFlipped(false);
      setTimeout(() => setCurrentIdx(i => i - 1), 150);
    }
  };

  if (!started) {
    return (
      <div className="p-4 md:p-6 max-w-xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <Layers size={22} className="text-emerald-500" />
          <h1 className={`text-xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>Flashcards</h1>
        </div>

        {known + unknown > 0 && (
          <div className={`mb-4 p-4 rounded-xl ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
            <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Last Session:</p>
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-500">{known}</p>
                <p className="text-xs text-gray-500">Known</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-500">{unknown}</p>
                <p className="text-xs text-gray-500">Need Review</p>
              </div>
            </div>
          </div>
        )}

        <div className={`rounded-xl p-5 mb-5 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-sm`}>
          <h3 className={`font-semibold text-sm mb-3 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Select Unit</h3>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setSelectedUnit('all')}
              className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                selectedUnit === 'all'
                  ? 'bg-emerald-600 text-white'
                  : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All ({allCards.length})
            </button>
            {units.map(u => (
              <button
                key={u.id}
                onClick={() => setSelectedUnit(u.id)}
                className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                  selectedUnit === u.id
                    ? 'bg-emerald-600 text-white'
                    : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Unit {u.id} ({u.flashcards.length})
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={start}
          className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-all hover:shadow-lg flex items-center justify-center gap-2"
        >
          <Layers size={18} />
          Start Flashcards
        </button>
      </div>
    );
  }

  if (currentIdx >= cards.length) {
    return (
      <div className="p-6 max-w-md mx-auto text-center">
        <div className="text-5xl mb-4">🎓</div>
        <h2 className={`text-2xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>Session Complete!</h2>
        <div className="flex justify-center gap-8 mt-4 mb-6">
          <div>
            <p className="text-3xl font-bold text-green-500">{known}</p>
            <p className="text-sm text-gray-500">Known</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-red-500">{unknown}</p>
            <p className="text-sm text-gray-500">Need Review</p>
          </div>
        </div>
        <button
          onClick={() => { setStarted(false); start(); }}
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw size={16} />
          Retry
        </button>
      </div>
    );
  }

  const card = cards[currentIdx];

  return (
    <div className="p-4 md:p-6 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Layers size={20} className="text-emerald-500" />
          <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {currentIdx + 1} / {cards.length}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-green-500 font-medium">{known} Known</span>
          <span className="text-xs text-red-500 font-medium">{unknown} Unknown</span>
          <button
            onClick={() => setStarted(false)}
            className={`p-1.5 rounded-lg ${darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div className={`h-1.5 rounded-full mb-6 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
        <div
          className="h-1.5 rounded-full bg-emerald-500 transition-all"
          style={{ width: `${(currentIdx / cards.length) * 100}%` }}
        />
      </div>

      {/* Card */}
      <div
        onClick={() => setFlipped(f => !f)}
        className="cursor-pointer mb-5"
        style={{ perspective: '1000px' }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.4 }}
          style={{ transformStyle: 'preserve-3d', position: 'relative', height: '200px' }}
        >
          {/* Front */}
          <div
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            className={`absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-6 ${
              darkMode ? 'bg-emerald-800/40 border border-emerald-700' : 'bg-emerald-50 border-2 border-emerald-300'
            } shadow-md`}
          >
            <p className={`text-xs font-semibold mb-3 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
              QUESTION (tap to flip)
            </p>
            <p className={`text-center font-semibold text-base md:text-lg leading-snug ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
              {card.front}
            </p>
          </div>
          {/* Back */}
          <div
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            className={`absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-6 ${
              darkMode ? 'bg-blue-900/40 border border-blue-700' : 'bg-blue-50 border-2 border-blue-300'
            } shadow-md`}
          >
            <p className={`text-xs font-semibold mb-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
              ANSWER
            </p>
            <p className={`text-center font-bold text-base md:text-xl leading-snug ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
              {card.back}
            </p>
          </div>
        </motion.div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={prev}
          disabled={currentIdx === 0}
          className={`p-3 rounded-xl border ${darkMode ? 'border-gray-700 hover:bg-gray-800 text-gray-400' : 'border-gray-200 hover:bg-gray-100 text-gray-500'} disabled:opacity-30 transition-all`}
        >
          <ChevronLeft size={20} />
        </button>
        {flipped ? (
          <>
            <button
              onClick={handleUnknown}
              className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-all flex items-center justify-center gap-2"
            >
              <X size={18} />
              Need Review
            </button>
            <button
              onClick={handleKnown}
              className="flex-1 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Check size={18} />
              Known
            </button>
          </>
        ) : (
          <button
            onClick={() => setFlipped(true)}
            className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-all"
          >
            Reveal Answer
          </button>
        )}
        <button
          onClick={() => { setFlipped(false); setTimeout(() => setCurrentIdx(i => Math.min(i + 1, cards.length - 1)), 100); }}
          disabled={currentIdx >= cards.length - 1}
          className={`p-3 rounded-xl border ${darkMode ? 'border-gray-700 hover:bg-gray-800 text-gray-400' : 'border-gray-200 hover:bg-gray-100 text-gray-500'} disabled:opacity-30 transition-all`}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
