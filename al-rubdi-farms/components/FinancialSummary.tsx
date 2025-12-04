
import React from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';

const FinancialSummary: React.FC = () => {
  const { farms } = useData();
  const { t } = useLanguage();

  const totalRevenue = farms.reduce((sum, farm) => sum + farm.revenue, 0);
  const totalExpenses = farms.reduce((sum, farm) => sum + farm.expenses, 0);
  const netProfit = totalRevenue - totalExpenses;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR' }).format(amount);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md h-full flex flex-col justify-between">
        <div className="space-y-6">
            <InfoRow label={t('totalRevenue')} value={formatCurrency(totalRevenue)} color="text-green-500" icon={<RevenueIcon />} />
            <InfoRow label={t('totalExpenses')} value={formatCurrency(totalExpenses)} color="text-red-500" icon={<ExpenseIcon />} />
        </div>
        <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">{t('netProfit')}</span>
                <span className={`text-2xl font-bold ${netProfit >= 0 ? 'text-brand-green-dark' : 'text-red-600'}`}>
                    {formatCurrency(netProfit)}
                </span>
            </div>
        </div>
    </div>
  );
};

interface InfoRowProps {
    label: string;
    value: string;
    color: string;
    icon: React.ReactNode;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value, color, icon }) => (
    <div className="flex items-center justify-between">
        <div className="flex items-center">
            <div className="p-2 bg-gray-100 rounded-full mr-3 rtl:ml-3 rtl:mr-0">{icon}</div>
            <span className="text-md text-gray-600 font-medium">{label}</span>
        </div>
        <span className={`font-semibold text-lg ${color}`}>{value}</span>
    </div>
);


const RevenueIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>);
const ExpenseIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" /></svg>);

export default FinancialSummary;
