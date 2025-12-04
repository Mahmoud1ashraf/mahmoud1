
import React, { useState, ReactNode } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../App';
import { useAuth } from '../contexts/AuthContext';
import Modal from './Modal';

// Helper Component for consistent section styling
const SettingsCard: React.FC<{ title: string; children: ReactNode }> = ({ title, children }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold text-brand-green-dark dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">{title}</h2>
        <div className="space-y-4">
            {children}
        </div>
    </div>
);

// Helper Component for toggle switches
const ToggleSwitch: React.FC<{ label: string; enabled: boolean; setEnabled: (enabled: boolean) => void; }> = ({ label, enabled, setEnabled }) => (
    <div className="flex items-center justify-between">
        <span className="text-gray-700 dark:text-gray-300">{label}</span>
        <button
            onClick={() => setEnabled(!enabled)}
            className={`${enabled ? 'bg-brand-green' : 'bg-gray-200 dark:bg-gray-600'} relative inline-flex items-center h-6 rounded-full w-11 transition-colors`}
            aria-checked={enabled}
            role="switch"
        >
            <span className={`${enabled ? 'translate-x-6 rtl:-translate-x-6' : 'translate-x-1 rtl:-translate-x-1'} inline-block w-4 h-4 transform bg-white rounded-full transition-transform`} />
        </button>
    </div>
);


const SettingsPage: React.FC = () => {
    const { t, language, setLanguage } = useLanguage();
    const { theme, toggleTheme } = useTheme();
    const { password, updatePassword, userProfile, updateUserProfile } = useAuth();

    // State for notification preferences
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [smsAlerts, setSmsAlerts] = useState(false);
    const [harvestReminders, setHarvestReminders] = useState(true);
    const [maintenanceSchedules, setMaintenanceSchedules] = useState(true);

    // Modal States
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [newPass, setNewPass] = useState('');
    const [tempProfile, setTempProfile] = useState(userProfile);

    const handleSavePassword = () => {
        if(newPass.length > 0) {
            updatePassword(newPass);
            setIsPasswordModalOpen(false);
            setNewPass('');
            alert(t('save'));
        }
    };

    const handleSaveProfile = () => {
        updateUserProfile(tempProfile);
        setIsProfileModalOpen(false);
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-brand-green-dark dark:text-white">{t('settings')}</h1>

            {/* Profile Settings */}
            <SettingsCard title={t('profileSettings')}>
                <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <img className="h-20 w-20 rounded-full object-cover" src="https://picsum.photos/100" alt="User" />
                    <div>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">{userProfile.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{t('generalManager')}</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">{t('email')}</label>
                        <p className="text-gray-800 dark:text-white">{userProfile.email}</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">{t('phoneNumber')}</label>
                        <p className="text-gray-800 dark:text-white">{userProfile.phone}</p>
                    </div>
                </div>
                 <div className="flex justify-end">
                    <button onClick={() => { setTempProfile(userProfile); setIsProfileModalOpen(true); }} className="bg-brand-brown-light hover:bg-brand-brown text-white font-bold py-2 px-4 rounded-lg transition-colors">{t('editProfile')}</button>
                </div>
            </SettingsCard>

             {/* Security Settings */}
             <SettingsCard title={t('securitySettings')}>
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-medium text-gray-700 dark:text-gray-300">{t('password')}</p>
                        <p className="text-sm text-gray-500">*************</p>
                    </div>
                    <button onClick={() => setIsPasswordModalOpen(true)} className="text-brand-green hover:underline">{t('changePassword')}</button>
                </div>
             </SettingsCard>

            {/* Notification Preferences */}
            <SettingsCard title={t('notificationPreferences')}>
                <ToggleSwitch label={`${t('lowStockAlerts')} (${t('viaEmail')})`} enabled={emailAlerts} setEnabled={setEmailAlerts} />
                <ToggleSwitch label={`${t('lowStockAlerts')} (${t('viaSMS')})`} enabled={smsAlerts} setEnabled={setSmsAlerts} />
                <ToggleSwitch label={t('harvestReminders')} enabled={harvestReminders} setEnabled={setHarvestReminders} />
                <ToggleSwitch label={t('maintenanceSchedules')} enabled={maintenanceSchedules} setEnabled={setMaintenanceSchedules} />
                 <div className="flex justify-end">
                    <button className="bg-brand-green hover:bg-brand-green-light text-white font-bold py-2 px-4 rounded-lg transition-colors">{t('savePreferences')}</button>
                </div>
            </SettingsCard>
            
             {/* Appearance Settings */}
            <SettingsCard title={t('appearance')}>
                <div className="flex items-center justify-between">
                     <label htmlFor="language-select" className="text-gray-700 dark:text-gray-300">{t('language')}</label>
                    <select 
                        id="language-select"
                        value={language} 
                        onChange={(e) => setLanguage(e.target.value as 'ar' | 'en')}
                        className="p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 focus:outline-none"
                    >
                        <option value="ar">العربية</option>
                        <option value="en">English</option>
                    </select>
                </div>
                 <div className="flex items-center justify-between">
                     <span className="text-gray-700 dark:text-gray-300">{t('theme')}</span>
                     <div className="flex items-center space-x-2 rtl:space-x-reverse p-1 bg-gray-200 dark:bg-gray-700 rounded-full">
                         <button onClick={() => theme === 'dark' && toggleTheme()} className={`px-4 py-1 rounded-full text-sm ${theme === 'light' ? 'bg-white shadow' : ''}`}>{t('light')}</button>
                         <button onClick={() => theme === 'light' && toggleTheme()} className={`px-4 py-1 rounded-full text-sm ${theme === 'dark' ? 'bg-gray-800 text-white shadow' : ''}`}>{t('dark')}</button>
                     </div>
                </div>
            </SettingsCard>

            {/* Data Management */}
             <SettingsCard title={t('dataManagement')}>
                <div className="flex flex-col md:flex-row gap-4">
                    <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">{t('exportAllData')}</button>
                    <button className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">{t('importData')}</button>
                </div>
            </SettingsCard>

            {/* Danger Zone */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-2 border-red-500">
                <h2 className="text-xl font-bold text-red-600 dark:text-red-500 mb-2">{t('dangerZone')}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{t('resetWarning')}</p>
                <button 
                    onClick={() => alert('This would open a confirmation modal.')}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors w-full md:w-auto">
                    {t('resetAppData')}
                </button>
            </div>

            {/* Modals */}
            <Modal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} title={t('changePassword')}>
                <div className="space-y-4">
                    <input 
                        type="password" 
                        placeholder={t('newPassword')} 
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                    />
                    <div className="flex justify-end space-x-2 rtl:space-x-reverse">
                        <button onClick={() => setIsPasswordModalOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded">{t('cancel')}</button>
                        <button onClick={handleSavePassword} className="px-4 py-2 bg-brand-green text-white rounded">{t('save')}</button>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} title={t('editProfile')}>
                 <div className="space-y-4">
                    <div>
                        <label className="block text-sm mb-1">{t('owner')}</label>
                        <input 
                            type="text" 
                            value={tempProfile.name}
                            onChange={(e) => setTempProfile({...tempProfile, name: e.target.value})}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-1">{t('email')}</label>
                        <input 
                            type="email" 
                            value={tempProfile.email}
                            onChange={(e) => setTempProfile({...tempProfile, email: e.target.value})}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                     <div>
                        <label className="block text-sm mb-1">{t('phoneNumber')}</label>
                        <input 
                            type="text" 
                            value={tempProfile.phone}
                            onChange={(e) => setTempProfile({...tempProfile, phone: e.target.value})}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <div className="flex justify-end space-x-2 rtl:space-x-reverse">
                        <button onClick={() => setIsProfileModalOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded">{t('cancel')}</button>
                        <button onClick={handleSaveProfile} className="px-4 py-2 bg-brand-green text-white rounded">{t('save')}</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default SettingsPage;
