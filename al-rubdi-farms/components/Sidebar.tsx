
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-green dark:text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6a2 2 0 100-4 2 2 0 000 4zm0 14a2 2 0 100-4 2 2 0 000 4zm6-8a2 2 0 100-4 2 2 0 000 4zm-12 0a2 2 0 100-4 2 2 0 000 4z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12m-3 0a3 3 0 106 0 3 3 0 10-6 0" />
    </svg>
);

type Page = 'dashboard' | 'farms' | 'workers' | 'resources' | 'reports' | 'finance' | 'settings' | 'salaries' | 'organizations' | 'purchases';

interface NavLinkProps {
    icon: React.ReactNode;
    text: string;
    page: Page;
    activePage: Page;
    setActivePage: (page: Page) => void;
}

const NavLink: React.FC<NavLinkProps> = ({ icon, text, page, activePage, setActivePage }) => {
    const isActive = activePage === page;
    return (
        <button 
            onClick={() => setActivePage(page)}
            className={`flex items-center space-x-4 rtl:space-x-reverse p-3 rounded-lg transition-colors duration-200 w-full text-right rtl:text-left ${isActive ? 'bg-brand-green text-white shadow-lg' : 'hover:bg-brand-green-light/20 text-gray-700 dark:text-gray-300 dark:hover:bg-gray-700'}`}>
            {icon}
            <span className="font-semibold">{text}</span>
        </button>
    );
};

interface SidebarProps {
    activePage: Page;
    setActivePage: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
    const { t } = useLanguage();
    const { logout } = useAuth();
    
    const navItems: { page: Page; icon: React.ReactNode; text: string }[] = [
        { page: 'dashboard', icon: <HomeIcon />, text: t('dashboard') },
        { page: 'farms', icon: <FarmIcon />, text: t('farms') },
        { page: 'workers', icon: <WorkerIcon />, text: t('workers') },
        { page: 'salaries', icon: <SalariesIcon />, text: t('salaries') },
        { page: 'organizations', icon: <BuildingIcon />, text: t('myOrganizations') },
        { page: 'resources', icon: <ResourceIcon />, text: t('resources') },
        { page: 'purchases', icon: <CartIcon />, text: t('purchases') },
        { page: 'finance', icon: <FinanceIcon />, text: t('finance') },
        { page: 'reports', icon: <ReportIcon />, text: t('reports') },
    ];
    
    return (
        <div className="w-64 bg-white dark:bg-gray-800 shadow-lg h-screen sticky top-0 p-4 flex-col justify-between hidden md:flex transition-colors duration-200">
            <div>
                <div className="flex items-center space-x-3 rtl:space-x-reverse p-2 mb-8">
                    <LeafIcon />
                    <h1 className="text-2xl font-bold text-brand-green-dark dark:text-white">{t('alrubdiFarms')}</h1>
                </div>

                <nav className="space-y-2">
                    {navItems.map(item => (
                        <NavLink 
                            key={item.page}
                            page={item.page}
                            icon={item.icon} 
                            text={item.text} 
                            activePage={activePage}
                            setActivePage={setActivePage}
                        />
                    ))}
                </nav>
            </div>
             <div className="p-2 space-y-2">
                <NavLink page="settings" icon={<SettingsIcon />} text={t('settings')} activePage={activePage} setActivePage={setActivePage} />
                <button 
                    onClick={logout}
                    className="flex items-center space-x-4 rtl:space-x-reverse p-3 rounded-lg transition-colors duration-200 w-full text-right rtl:text-left hover:bg-red-50 text-red-600 dark:hover:bg-red-900/20 dark:text-red-400 mt-2 border-t border-gray-200 dark:border-gray-700 pt-4">
                    <LogoutIcon />
                    <span className="font-semibold">{t('logout')}</span>
                </button>
             </div>
        </div>
    );
}

const HomeIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> );
const FarmIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M14 10h4.764a1 1 0 01.789 1.624l-3.193 4.8a1 1 0 01-1.54.001L12 12.43l-2.02 3.03a1 1 0 01-1.54-.001l-3.193-4.8A1 1 0 014.236 10H9v4a1 1 0 102 0v-4z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 15.879l-1.414 1.414A2 2 0 0111.293 18H10V9.414a1 1 0 01.293-.707l2-2A1 1 0 0113.707 7H14v8.879z"></path></svg> );
const WorkerIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg> );
const ResourceIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg> );
const ReportIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> );
const FinanceIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg> );
const SettingsIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> );
const SalariesIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01m0 12v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> );
const BuildingIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> );
const CartIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg> );
const LogoutIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg> );

export default Sidebar;
