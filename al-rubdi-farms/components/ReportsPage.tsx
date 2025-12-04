
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import ProductionChart from './ProductionChart';
import FinancialSummary from './FinancialSummary';
import { useData } from '../contexts/DataContext';

const ReportsPage: React.FC = () => {
    const { t } = useLanguage();
    const { farms, workers } = useData();
    
    const totalArea = farms.reduce((acc, farm) => acc + farm.area, 0);
    const activeWorkers = workers.filter(w => w.status === 'Active').length;

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-brand-green-dark dark:text-white">{t('reports')}</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-bold text-brand-green-dark dark:text-white mb-4">{t('financialSummary')}</h2>
                    <FinancialSummary />
                </div>
                 <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-bold text-brand-green-dark dark:text-white mb-4">Farm Overview</h2>
                    <div className="space-y-4 text-lg">
                        <div className="flex justify-between text-gray-700 dark:text-gray-300"><span>Total Farms:</span> <span className="font-semibold text-gray-900 dark:text-white">{farms.length}</span></div>
                        <div className="flex justify-between text-gray-700 dark:text-gray-300"><span>Total Area:</span> <span className="font-semibold text-gray-900 dark:text-white">{totalArea} {t('hectare')}</span></div>
                        <div className="flex justify-between text-gray-700 dark:text-gray-300"><span>Active Workers:</span> <span className="font-semibold text-gray-900 dark:text-white">{activeWorkers} / {workers.length}</span></div>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                <h2 className="text-xl font-bold text-brand-green-dark dark:text-white mb-4">{t('productionChart')}</h2>
                <div className="h-96">
                    <ProductionChart />
                </div>
            </div>
        </div>
    );
};

export default ReportsPage;
