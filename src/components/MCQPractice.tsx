import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle, XCircle, RotateCcw, ChevronRight, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MCQ } from '../types';

export default function MCQPractice() {
  const { darkMode, units } = useApp();
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<MCQ[]>([]);

  const allMCQs = units.flatMap(u => u.mcqs.map(q => ({ ...q, unitId: u.id })));

  const startQuiz = () => {
    const qs = selectedUnit === 'all'
      ? allMCQs
      : units.find(u => u.id === selectedUnit)?.mcqs || [];
    const shuffled = [...qs].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setStarted(true);
  };

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    if (idx === questions[currentIdx].answer) setScore(s => s + 1);
  };

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const reset = () => {
    setStarted(false);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setCurrentIdx(0);
  };

  if (!started) {
    return (
      <div className="p-4 md:p-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <Brain size={22} className="text-blue-500" />
          <h1 className={`text-xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>MCQ Practice</h1>
        </div>

        <div className={`rounded-xl p-5 mb-5 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-sm`}>
          <h3 className={`font-semibold text-sm mb-3 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Select Unit</h3>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setSelectedUnit('all')}
              className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                selectedUnit === 'all'
                  ? 'bg-blue-600 text-white'
                  : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Units ({allMCQs.length})
            </button>
            {units.map(u => (
              <button
                key={u.id}
                onClick={() => setSelectedUnit(u.id)}
                className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                  selectedUnit === u.id
                    ? 'bg-blue-600 text-white'
                    : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Unit {u.id} ({u.mcqs.length})
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={startQuiz}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all hover:shadow-lg flex items-center justify-center gap-2"
        >
          <Brain size={18} />
          Start MCQ Quiz
        </button>

        <div className={`mt-4 p-4 rounded-xl ${darkMode ? 'bg-blue-900/20 border border-blue-800/30' : 'bg-blue-50 border border-blue-200'}`}>
          <p className={`text-xs font-semibold mb-2 ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>Tips for MCQs:</p>
          <ul className={`text-xs space-y-1 ${darkMode ? 'text-blue-200' : 'text-blue-600'}`}>
            <li>• Botanical names में Family याद रखें</li>
            <li>• Vinca rosea = Vincristine (Anti-cancer) — always exam mein aata hai</li>
            <li>• Vavilov के 8 centres याद करें</li>
          </ul>
        </div>
      </div>
    );
  }

  if (showResult) {
    const percent = Math.round(score / questions.length * 100);
    return (
      <div className="p-4 md:p-6 max-w-md mx-auto text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`rounded-2xl p-8 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-lg`}
        >
          <div className="text-6xl mb-4">{percent >= 80 ? '🎉' : percent >= 60 ? '👍' : '📚'}</div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
            {score}/{questions.length}
          </h2>
          <p className={`text-lg font-semibold mt-1 ${percent >= 80 ? 'text-green-500' : percent >= 60 ? 'text-yellow-500' : 'text-red-500'}`}>
            {percent}% Score
          </p>
          <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {percent >= 80 ? 'Excellent! You are exam ready!' : percent >= 60 ? 'Good! Revise weak areas.' : 'Need more practice. Read notes again.'}
          </p>
          <button
            onClick={reset}
            className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw size={16} />
            Try Again
          </button>
        </motion.div>
      </div>
    );
  }

  const q = questions[currentIdx];

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Brain size={20} className="text-blue-500" />
          <span className={`font-semibold text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Question {currentIdx + 1}/{questions.length}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className={`text-sm font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
            Score: {score}
          </div>
          <button onClick={reset} className={`p-1.5 rounded-lg ${darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}>
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className={`h-2 rounded-full mb-5 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
        <div
          className="h-2 rounded-full bg-blue-500 transition-all"
          style={{ width: `${(currentIdx / questions.length) * 100}%` }}
        />
      </div>

      <motion.div
        key={currentIdx}
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        className={`rounded-xl p-5 mb-4 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-sm`}
      >
        <p className={`font-semibold text-sm md:text-base leading-relaxed ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
          {q.question}
        </p>
      </motion.div>

      <div className="space-y-2.5">
        {q.options.map((option, i) => {
          let style = '';
          if (selectedAnswer === null) {
            style = darkMode
              ? 'bg-gray-800 border-gray-700 hover:border-blue-500 hover:bg-gray-750 text-gray-300'
              : 'bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50/30 text-gray-700';
          } else if (i === q.answer) {
            style = darkMode
              ? 'bg-green-900/40 border-green-600 text-green-300'
              : 'bg-green-50 border-green-500 text-green-800';
          } else if (i === selectedAnswer && selectedAnswer !== q.answer) {
            style = darkMode
              ? 'bg-red-900/40 border-red-600 text-red-300'
              : 'bg-red-50 border-red-500 text-red-800';
          } else {
            style = darkMode ? 'bg-gray-800 border-gray-700 text-gray-400 opacity-60' : 'bg-white border-gray-200 text-gray-500 opacity-60';
          }

          return (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleAnswer(i)}
              disabled={selectedAnswer !== null}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all flex items-start gap-3 ${style}`}
            >
              <span className="font-bold text-xs mt-0.5 flex-shrink-0">
                {['A', 'B', 'C', 'D'][i]}.
              </span>
              <span className="text-sm">{option}</span>
              {selectedAnswer !== null && i === q.answer && (
                <CheckCircle size={16} className="ml-auto flex-shrink-0 mt-0.5 text-green-500" />
              )}
              {selectedAnswer === i && i !== q.answer && (
                <XCircle size={16} className="ml-auto flex-shrink-0 mt-0.5 text-red-500" />
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedAnswer !== null && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-4 rounded-xl ${
              selectedAnswer === q.answer
                ? darkMode ? 'bg-green-900/30 border border-green-700' : 'bg-green-50 border border-green-200'
                : darkMode ? 'bg-red-900/30 border border-red-700' : 'bg-red-50 border border-red-200'
            }`}
          >
            <p className={`text-xs font-semibold mb-1 ${selectedAnswer === q.answer ? 'text-green-500' : 'text-red-500'}`}>
              {selectedAnswer === q.answer ? '✓ सही उत्तर!' : '✗ गलत उत्तर'}
            </p>
            <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {q.explanation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {selectedAnswer !== null && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={nextQuestion}
          className="mt-4 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
        >
          {currentIdx < questions.length - 1 ? (
            <>Next Question <ChevronRight size={16} /></>
          ) : (
            <>See Results <Trophy size={16} /></>
          )}
        </motion.button>
      )}
    </div>
  );
}
