
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import FinancialSummary from './FinancialSummary';
import { FinancialTransaction } from '../types';
import Modal from './Modal';

const TransactionRow: React.FC<{ transaction: FinancialTransaction, farmName: string }> = ({ transaction, farmName }) => {
    const { t, language } = useLanguage();
    const isRevenue = transaction.type === 'Revenue';

    return (
        <tr className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
            <td className="px-6 py-4">{new Date(transaction.date).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}</td>
            <td className="px-6 py-4">{transaction.description}</td>
            <td className="px-6 py-4">{farmName}</td>
            <td className="px-6 py-4">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${isRevenue ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'}`}>
                    {t(transaction.type === 'Revenue' ? 'revenue' : 'expense')}
                </span>
            </td>
            <td className={`px-6 py-4 font-semibold ${isRevenue ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {isRevenue ? '+' : '-'} {new Intl.NumberFormat(language === 'ar' ? 'ar-SA' : 'en-US', { style: 'currency', currency: 'SAR' }).format(transaction.amount)}
            </td>
        </tr>
    );
};

const FinancePage: React.FC = () => {
    const { financialTransactions, farms, addTransaction } = useData();
    const { t } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [newTransaction, setNewTransaction] = useState<Omit<FinancialTransaction, 'id'>>({
        type: 'Expense',
        description: '',
        amount: 0,
        date: new Date().toISOString().split('T')[0],
        farmId: farms.length > 0 ? farms[0].id : 0,
    });
    
    const getFarmName = (farmId: number) => farms.find(f => f.id === farmId)?.name || 'N/A';

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        addTransaction(newTransaction);
        setIsModalOpen(false);
        setNewTransaction({
             type: 'Expense',
             description: '',
             amount: 0,
             date: new Date().toISOString().split('T')[0],
             farmId: farms.length > 0 ? farms[0].id : 0,
        });
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                 <h1 className="text-3xl font-bold text-brand-green-dark dark:text-white">{t('finance')}</h1>
                 <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-brand-green hover:bg-brand-green-dark text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    {t('addTransaction')}
                </button>
            </div>
            
            <FinancialSummary />

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md overflow-x-auto">
                <h2 className="text-xl font-bold text-brand-green-dark dark:text-white mb-4">{t('financialTransactions')}</h2>
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('date')}</th>
                            <th scope="col" className="px-6 py-3">{t('description')}</th>
                            <th scope="col" className="px-6 py-3">{t('farms')}</th>
                            <th scope="col" className="px-6 py-3">{t('transactionType')}</th>
                            <th scope="col" className="px-6 py-3">{t('amount')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {financialTransactions
                            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                            .map(transaction => (
                            <TransactionRow key={transaction.id} transaction={transaction} farmName={getFarmName(transaction.farmId)} />
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('addTransaction')}>
                <form onSubmit={handleAdd} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('transactionType')}</label>
                        <select
                            value={newTransaction.type}
                            onChange={e => setNewTransaction({ ...newTransaction, type: e.target.value as any })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        >
                            <option value="Revenue">{t('revenue')}</option>
                            <option value="Expense">{t('expense')}</option>
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('description')}</label>
                        <input
                            type="text"
                            value={newTransaction.description}
                            onChange={e => setNewTransaction({ ...newTransaction, description: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('amount')}</label>
                        <input
                            type="number"
                            value={newTransaction.amount}
                            onChange={e => setNewTransaction({ ...newTransaction, amount: Number(e.target.value) })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('date')}</label>
                        <input
                            type="date"
                            value={newTransaction.date}
                            onChange={e => setNewTransaction({ ...newTransaction, date: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('farms')}</label>
                        <select
                            value={newTransaction.farmId}
                            onChange={e => setNewTransaction({ ...newTransaction, farmId: Number(e.target.value) })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        >
                            {farms.map(f => (
                                <option key={f.id} value={f.id}>{f.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex justify-end space-x-2 rtl:space-x-reverse pt-2">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded">{t('cancel')}</button>
                        <button type="submit" className="px-4 py-2 bg-brand-green text-white rounded">{t('save')}</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default FinancePage;
