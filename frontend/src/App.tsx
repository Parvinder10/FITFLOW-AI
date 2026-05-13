import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AICoach from './pages/AICoach';
import Workflows from './pages/Workflows';
import Login from './pages/Login';
import Signup from './pages/Signup';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activePage, setActivePage] = useState('dashboard');
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');

  if (!isAuthenticated) {
    return authView === 'login' 
      ? <Login onSwitch={() => setAuthView('signup')} /> 
      : <Signup onSwitch={() => setAuthView('login')} />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'chat': return <AICoach />;
      case 'workflows': return <Workflows />;
      case 'settings': return <div className="text-white p-8 glass">Settings coming soon...</div>;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout activePage={activePage} onPageChange={setActivePage}>
      {renderPage()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
