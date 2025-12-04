
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../App';
import { useAuth } from '../contexts/AuthContext';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green"
            aria-label="Toggle theme"
        >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
        </button>
    );
};

const LanguageSwitcher = () => {
    const { language, setLanguage } = useLanguage();
    const toggleLanguage = () => {
        setLanguage(language === 'ar' ? 'en' : 'ar');
    };

    return (
        <button onClick={toggleLanguage} className="bg-white dark:bg-gray-700 px-3 py-2 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 flex items-center">
            {language === 'ar' ? 'EN' : 'AR'}
            <GlobeIcon className="w-5 h-5 ltr:ml-2 rtl:mr-2" />
        </button>
    );
};

const Header: React.FC = () => {
    const { t } = useLanguage();
    const { userProfile } = useAuth();

    return (
        <header className="bg-white dark:bg-gray-800 shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
            <h1 className="text-xl font-semibold text-gray-800 dark:text-white">{t('dashboard')}</h1>
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="relative hidden md:block">
                    <span className="absolute inset-y-0 ltr:left-0 rtl:right-0 flex items-center pl-3 rtl:pl-0 rtl:pr-3">
                        <SearchIcon className="w-5 h-5 text-gray-400" />
                    </span>
                    <input 
                        type="text" 
                        placeholder={t('search')}
                        className="w-full ltr:pl-10 rtl:pr-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green-light"
                    />
                </div>
                <ThemeToggle />
                <LanguageSwitcher />
                 <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <img className="h-10 w-10 rounded-full object-cover" src="https://picsum.photos/100" alt="User" />
                    <div className="hidden sm:block">
                        <p className="font-semibold text-gray-800 dark:text-white">{userProfile.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{t('generalManager')}</p>
                    </div>
                </div>
            </div>
        </header>
    );
}

const SearchIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const GlobeIcon = ({ className = "w-6 h-6" }) => (
     <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9M3 12a9 9 0 019-9m-9 9a9 9 0 009 9m-9-9h18" /></svg>
);

const SunIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M12 12a5 5 0 100-10 5 5 0 000 10z" />
    </svg>
);

const MoonIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);


export default Header;
