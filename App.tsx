import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import UnitPage from './components/UnitPage';
import MCQPractice from './components/MCQPractice';
import Flashcards from './components/Flashcards';
import PYQPage from './components/PYQPage';
import ScientificNames from './components/ScientificNames';
import LastNightRevision from './components/LastNightRevision';
import GuessPaper from './components/GuessPaper';

function AppContent() {
  const { darkMode, currentView } = useApp();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'unit': return <UnitPage />;
      case 'mcq': return <MCQPractice />;
      case 'flashcards': return <Flashcards />;
      case 'pyq': return <PYQPage />;
      case 'scientific-names': return <ScientificNames />;
      case 'last-night': return <LastNightRevision />;
      case 'guess-paper': return <GuessPaper />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-950 text-gray-100' : 'bg-gray-50 text-gray-900'} transition-colors duration-200`}>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 min-w-0 overflow-y-auto">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
