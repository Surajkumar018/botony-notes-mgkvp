import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown, ChevronUp, Star, BookOpen, List, Table2,
  Lightbulb, CheckCircle, Brain, ArrowLeft
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Unit, Topic } from '../types';

type Tab = 'notes' | 'definitions' | 'tables' | 'mnemonics' | 'keypoints' | 'botanical' | 'viva';

export default function UnitPage() {
  const { darkMode, selectedUnit, setCurrentView, setSelectedUnit, setUnitProgress, progress } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('notes');
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);

  if (!selectedUnit) return null;
  const unit = selectedUnit;

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'notes', label: 'Notes', icon: BookOpen },
    { id: 'keypoints', label: 'Key Points', icon: Star },
    { id: 'definitions', label: 'Definitions', icon: List },
    ...(unit.botanicalNames ? [{ id: 'botanical' as Tab, label: 'Botanical Names', icon: Brain }] : []),
    { id: 'tables', label: 'Tables', icon: Table2 },
    { id: 'mnemonics', label: 'Mnemonics', icon: Lightbulb },
    { id: 'viva', label: 'Viva Questions', icon: CheckCircle },
  ];

  const prog = progress[unit.id] || 0;

  const markComplete = () => {
    setUnitProgress(unit.id, 100);
  };

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto">
      {/* Back button */}
      <button
        onClick={() => { setCurrentView('dashboard'); setSelectedUnit(null); }}
        className={`flex items-center gap-2 text-sm mb-4 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-800'} transition-colors`}
      >
        <ArrowLeft size={16} />
        <span>Back to Dashboard</span>
      </button>

      {/* Unit Header */}
      <div className={`rounded-xl p-5 mb-5 ${darkMode ? 'bg-green-900/30 border border-green-800/50' : 'bg-green-50 border border-green-200'}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${darkMode ? 'bg-green-800 text-green-300' : 'bg-green-100 text-green-700'}`}>
              Unit {unit.id}
            </span>
            <h1 className={`text-lg md:text-xl font-bold mt-2 ${darkMode ? 'text-green-100' : 'text-green-900'} leading-tight`}>
              {unit.title}
            </h1>
            <p className={`text-sm mt-1 ${darkMode ? 'text-green-300' : 'text-green-700'}`}>
              {unit.hindiTitle}
            </p>
          </div>
          {prog < 100 && (
            <button
              onClick={markComplete}
              className="flex-shrink-0 flex items-center gap-1.5 text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg transition-colors"
            >
              <CheckCircle size={13} />
              Mark Done
            </button>
          )}
          {prog === 100 && (
            <div className="flex-shrink-0 flex items-center gap-1.5 text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-lg">
              <CheckCircle size={13} />
              Completed
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-2 mb-5 scrollbar-none">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex-shrink-0 ${
              activeTab === id
                ? darkMode
                  ? 'bg-green-700 text-white'
                  : 'bg-green-600 text-white'
                : darkMode
                  ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Icon size={12} />
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.15 }}
        >
          {activeTab === 'notes' && (
            <div className="space-y-3">
              {unit.topics.map(topic => (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  darkMode={darkMode}
                  expanded={expandedTopic === topic.id}
                  onToggle={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
                />
              ))}
            </div>
          )}

          {activeTab === 'keypoints' && (
            <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-sm`}>
              <h3 className={`font-bold text-sm mb-3 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                महत्वपूर्ण बिंदु (Key Points)
              </h3>
              <ul className="space-y-2">
                {unit.keyPoints.map((pt, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className={`flex items-start gap-2.5 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                  >
                    <span className="text-green-500 mt-0.5 flex-shrink-0">★</span>
                    <span>{pt}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'definitions' && (
            <div className="space-y-3">
              {unit.definitions.map((def, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={`rounded-xl p-4 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} shadow-sm`}
                >
                  <h4 className={`font-bold text-sm mb-1.5 ${darkMode ? 'text-green-400' : 'text-green-700'}`}>
                    {def.term}
                  </h4>
                  <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {def.definition}
                  </p>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'botanical' && unit.botanicalNames && (
            <div className="overflow-x-auto">
              <table className={`w-full text-xs ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <thead>
                  <tr className={darkMode ? 'bg-gray-700' : 'bg-green-50'}>
                    {['Common Name', 'Hindi', 'Botanical Name', 'Family', 'Part Used', 'Uses'].map(h => (
                      <th key={h} className={`text-left px-3 py-2 font-semibold border-b ${darkMode ? 'border-gray-600 text-gray-200' : 'border-green-200 text-green-800'}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {unit.botanicalNames.map((bn, i) => (
                    <tr key={i} className={`border-b ${darkMode ? 'border-gray-700 hover:bg-gray-750' : 'border-gray-100 hover:bg-green-50/50'} transition-colors`}>
                      <td className="px-3 py-2 font-medium">{bn.commonName}</td>
                      <td className="px-3 py-2">{bn.hindiName}</td>
                      <td className={`px-3 py-2 italic ${darkMode ? 'text-green-400' : 'text-green-700'}`}>{bn.botanicalName}</td>
                      <td className="px-3 py-2">{bn.family}</td>
                      <td className="px-3 py-2">{bn.partUsed || '-'}</td>
                      <td className="px-3 py-2">{bn.uses || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'tables' && (
            <div className="space-y-5">
              {unit.tables.map((tbl, ti) => (
                <div key={ti} className={`rounded-xl overflow-hidden border ${darkMode ? 'border-gray-700' : 'border-gray-200'} shadow-sm`}>
                  <div className={`px-4 py-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <h4 className={`font-semibold text-sm ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{tbl.title}</h4>
                  </div>
                  <div className="overflow-x-auto">
                    <table className={`w-full text-xs ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      <thead>
                        <tr className={darkMode ? 'bg-gray-800' : 'bg-white'}>
                          {tbl.headers.map(h => (
                            <th key={h} className={`text-left px-3 py-2 font-semibold border-b ${darkMode ? 'border-gray-600 text-green-400' : 'border-gray-200 text-green-700'}`}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tbl.rows.map((row, ri) => (
                          <tr key={ri} className={`border-b ${darkMode ? 'border-gray-700 even:bg-gray-800/50' : 'border-gray-100 even:bg-gray-50'}`}>
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-3 py-2">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'mnemonics' && (
            <div className="space-y-3">
              {unit.mnemonics.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className={`rounded-xl p-4 ${darkMode ? 'bg-amber-900/20 border border-amber-800/40' : 'bg-amber-50 border border-amber-200'}`}
                >
                  <p className={`text-xs font-semibold mb-1 ${darkMode ? 'text-amber-400' : 'text-amber-700'}`}>{m.topic}</p>
                  <p className={`text-xl font-bold my-2 ${darkMode ? 'text-amber-300' : 'text-amber-800'} tracking-wider`}>
                    {m.trick}
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-amber-200' : 'text-amber-700'}`}>{m.explanation}</p>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'viva' && (
            <div className="space-y-2">
              {unit.vivaQuestions.map((q, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className={`flex items-start gap-3 p-3 rounded-lg ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}
                >
                  <span className={`text-xs font-bold mt-0.5 w-5 flex-shrink-0 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                    {i + 1}.
                  </span>
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{q}</p>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function TopicCard({ topic, darkMode, expanded, onToggle }: {
  topic: Topic;
  darkMode: boolean;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={`rounded-xl border overflow-hidden ${
      darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
    } shadow-sm`}>
      <button
        onClick={onToggle}
        className={`w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors ${
          darkMode ? 'hover:bg-gray-750' : 'hover:bg-gray-50'
        }`}
      >
        {topic.important && (
          <span className="mt-0.5 flex-shrink-0 text-yellow-500">
            <Star size={14} fill="currentColor" />
          </span>
        )}
        <div className="flex-1 min-w-0">
          <p className={`font-semibold text-sm ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
            {topic.title}
          </p>
          <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {topic.hindiTitle}
          </p>
        </div>
        {expanded ? (
          <ChevronUp size={16} className={darkMode ? 'text-gray-400' : 'text-gray-400'} />
        ) : (
          <ChevronDown size={16} className={darkMode ? 'text-gray-400' : 'text-gray-400'} />
        )}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.2 }}
            style={{ overflow: 'hidden' }}
          >
            <div className={`px-4 pb-4 ${darkMode ? 'border-t border-gray-700' : 'border-t border-gray-100'}`}>
              <div
                className={`mt-3 text-sm prose prose-sm max-w-none ${darkMode ? 'prose-invert text-gray-300' : 'text-gray-700'}`}
                dangerouslySetInnerHTML={{ __html: formatContent(topic.content) }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function formatContent(content: string): string {
  return content
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h4 class="text-base font-bold mt-3 mb-1">$1</h4>')
    .replace(/^## (.+)$/gm, '<h3 class="text-base font-bold mt-3 mb-1">$1</h3>')
    .replace(/^# (.+)$/gm, '<h2 class="text-lg font-bold mt-4 mb-2">$1</h2>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li class="ml-4 list-decimal">$2</li>')
    .replace(/✓ (.+)/g, '<span class="text-green-500">✓</span> $1')
    .replace(/\n\n/g, '</p><p class="mt-2">')
    .replace(/\n/g, '<br/>')
    .replace(/^/, '<p class="mt-2">')
    .replace(/$/, '</p>');
}
