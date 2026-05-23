import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, BookOpen, HelpCircle, Layers, Star, Clock, Target,
  FlaskConical, FileText, X, ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const navItems = [
  { icon: Home, label: 'Dashboard', view: 'dashboard' as const },
  { icon: BookOpen, label: 'Scientific Names Test', view: 'scientific-names' as const },
  { icon: HelpCircle, label: 'MCQ Practice', view: 'mcq' as const },
  { icon: Layers, label: 'Flashcards', view: 'flashcards' as const },
  { icon: FileText, label: 'PYQ Analysis', view: 'pyq' as const },
  { icon: Clock, label: 'Last Night Revision', view: 'last-night' as const },
  { icon: Star, label: 'Guess Paper 2026', view: 'guess-paper' as const },
];

export default function Sidebar() {
  const { darkMode, currentView, setCurrentView, units, selectedUnit, setSelectedUnit, setSidebarOpen, sidebarOpen, progress } = useApp();

  const navBg = darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200';
  const itemBase = `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer`;
  const itemActive = darkMode ? 'bg-green-900/60 text-green-300' : 'bg-green-50 text-green-700';
  const itemHover = darkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-50 text-gray-600';

  const handleNav = (view: typeof navItems[0]['view']) => {
    setCurrentView(view);
    setSelectedUnit(null);
    setSidebarOpen(false);
  };

  const handleUnit = (unit: typeof units[0]) => {
    setSelectedUnit(unit);
    setCurrentView('unit');
    setSidebarOpen(false);
  };

  const sidebarContent = (
    <nav className={`w-64 h-full flex flex-col ${navBg} border-r overflow-y-auto`}>
      <div className="p-4">
        <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Navigation</p>
        {navItems.map(({ icon: Icon, label, view }) => (
          <button
            key={view}
            onClick={() => handleNav(view)}
            className={`${itemBase} w-full mb-1 ${currentView === view && !selectedUnit ? itemActive : itemHover}`}
          >
            <Icon size={16} />
            <span>{label}</span>
            {currentView === view && !selectedUnit && <ChevronRight size={14} className="ml-auto" />}
          </button>
        ))}
      </div>

      <div className="px-4 pb-4">
        <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Units</p>
        {units.map(unit => {
          const prog = progress[unit.id] || 0;
          const isActive = selectedUnit?.id === unit.id;
          return (
            <button
              key={unit.id}
              onClick={() => handleUnit(unit)}
              className={`${itemBase} w-full mb-1 flex-col items-start gap-1 ${isActive ? itemActive : itemHover}`}
            >
              <div className="flex items-center gap-2 w-full">
                <Target size={14} />
                <span className="text-xs leading-tight flex-1 text-left">Unit {unit.id}</span>
                {prog > 0 && (
                  <span className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'}`}>{prog}%</span>
                )}
              </div>
              <p className={`text-xs leading-tight text-left ${darkMode ? 'text-gray-500' : 'text-gray-400'} pl-5`} style={{ fontSize: '10px' }}>
                {unit.hindiTitle.substring(0, 40)}...
              </p>
              {prog > 0 && (
                <div className={`w-full h-1 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} ml-5 mt-0.5`} style={{ width: 'calc(100% - 1.25rem)' }}>
                  <div
                    className="h-1 rounded-full bg-green-500 transition-all"
                    style={{ width: `${prog}%` }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-auto p-4 border-t border-gray-200 dark:border-gray-700">
        <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'} space-y-1`}>
          <p className="font-medium">MGKVP B.Sc. Botany</p>
          <p>Plant Resource Utilization</p>
          <p>B040404TM • Sem IV</p>
        </div>
      </div>
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:block flex-shrink-0 w-64 h-[calc(100vh-4rem)] sticky top-16 overflow-hidden">
        {sidebarContent}
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="lg:hidden fixed top-0 left-0 h-full z-50"
            >
              <div className="relative h-full">
                <button
                  onClick={() => setSidebarOpen(false)}
                  className={`absolute top-3 right-3 z-10 p-1.5 rounded-lg ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-600'}`}
                >
                  <X size={16} />
                </button>
                {sidebarContent}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
