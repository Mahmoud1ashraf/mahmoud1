
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../App';

const Login: React.FC = () => {
  const [inputPass, setInputPass] = useState('');
  const [error, setError] = useState(false);
  const { login } = useAuth();
  const { t } = useLanguage();
  const { theme } = useTheme();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(inputPass)) {
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-100 dark:bg-gray-900 transition-colors duration-200">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md transform transition-all">
        <div className="text-center mb-8">
            <div className="w-20 h-20 bg-brand-green rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('alrubdiFarms')}</h1>
            <p className="text-gray-500 dark:text-gray-400">{t('loginTitle')}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('password')}
            </label>
            <input
              type="password"
              id="password"
              value={inputPass}
              onChange={(e) => setInputPass(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-brand-green focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
              placeholder="123"
            />
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">
              {t('wrongPassword')}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            {t('login')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
