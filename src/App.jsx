import { useState } from 'react';
import Sidebar from './components/Sidebar';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import HistoryPage from './pages/HistoryPage';
import AwardsPage from './pages/AwardsPage';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'awards':
        return <AwardsPage />;
      case 'history':
        return <HistoryPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#1E1E1E] text-[#E0E0E0]">
      <Sidebar setActiveSection={setActiveSection} />
      {renderSection()}
    </div>
  );
}

export default App;
