
import React, { useState, createContext, useContext, useEffect, useMemo } from 'react';
import { DataProvider } from './contexts/DataContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FarmsPage from './components/FarmsPage';
import WorkersPage from './components/WorkersPage';
import ResourcesPage from './components/ResourcesPage';
import ReportsPage from './components/ReportsPage';
import FinancePage from './components/FinancePage';
import SettingsPage from './components/SettingsPage';
import SalariesPage from './components/SalariesPage';
import OrganizationsPage from './components/OrganizationsPage';
import PurchasesPage from './components/PurchasesPage';
import Login from './components/Login';

type Page = 'dashboard' | 'farms' | 'workers' | 'resources' | 'reports' | 'finance' | 'settings' | 'salaries' | 'organizations' | 'purchases';
type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const AppLayout = () => {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Login />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'farms':
        return <FarmsPage />;
      case 'workers':
        return <WorkersPage />;
      case 'resources':
        return <ResourcesPage />;
      case 'reports':
        return <ReportsPage />;
      case 'finance':
        return <FinancePage />;
      case 'settings':
        return <SettingsPage />;
      case 'salaries':
        return <SalariesPage />;
      case 'organizations':
        return <OrganizationsPage />;
      case 'purchases':
        return <PurchasesPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex-1 flex flex-col h-screen">
        <Header />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto bg-stone-100 dark:bg-gray-900 transition-colors duration-200">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}


function App() {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
  }, [theme]);

  const themeValue = useMemo(() => ({
    theme,
    toggleTheme: () => {
      setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    }
  }), [theme]);

  return (
    <LanguageProvider>
      <DataProvider>
        <AuthProvider>
          <ThemeContext.Provider value={themeValue}>
            <div className="font-sans">
              <AppLayout />
            </div>
          </ThemeContext.Provider>
        </AuthProvider>
      </DataProvider>
    </LanguageProvider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default App;
