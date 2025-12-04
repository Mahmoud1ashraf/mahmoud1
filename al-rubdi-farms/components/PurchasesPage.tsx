
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Purchase } from '../types';
import Modal from './Modal';

const PaperClipIcon = ({ className = "w-5 h-5" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>);
const EyeIcon = ({ className = "w-5 h-5" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>);

const PurchasesPage: React.FC = () => {
    const { purchases, addPurchase } = useData();
    const { t, language } = useLanguage();
    
    // Stats
    const totalPurchasesCost = purchases.reduce((acc, curr) => acc + curr.cost, 0);

    // Modal States
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);

    // Form State
    const [newPurchase, setNewPurchase] = useState<Omit<Purchase, 'id'>>({
        itemName: '',
        cost: 0,
        category: 'Equipment',
        supplier: '',
        date: new Date().toISOString().split('T')[0],
        invoiceImage: null,
        notes: ''
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewPurchase(prev => ({ ...prev, invoiceImage: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addPurchase(newPurchase);
        setIsAddModalOpen(false);
        // Reset
        setNewPurchase({
            itemName: '',
            cost: 0,
            category: 'Equipment',
            supplier: '',
            date: new Date().toISOString().split('T')[0],
            invoiceImage: null,
            notes: ''
        });
    };

    const viewInvoice = (imageUrl: string | null) => {
        if (imageUrl) {
            setSelectedInvoice(imageUrl);
            setIsInvoiceModalOpen(true);
        } else {
            alert(t('noInvoice'));
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat(language === 'ar' ? 'ar-SA' : 'en-US', { style: 'currency', currency: 'SAR' }).format(amount);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-brand-green-dark dark:text-white">{t('purchases')}</h1>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="bg-brand-green hover:bg-brand-green-dark text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center space-x-2 rtl:space-x-reverse"
                >
                    <span className="text-xl">+</span>
                    <span>{t('addPurchase')}</span>
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-r-4 border-brand-green">
                    <h3 className="text-gray-500 dark:text-gray-400 font-medium">{t('totalPurchases')}</h3>
                    <p className="text-3xl font-bold text-gray-800 dark:text-white mt-2">{formatCurrency(totalPurchasesCost)}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-r-4 border-brand-brown">
                    <h3 className="text-gray-500 dark:text-gray-400 font-medium">{t('recentPurchases')}</h3>
                    <p className="text-3xl font-bold text-gray-800 dark:text-white mt-2">{purchases.length}</p>
                </div>
            </div>

            {/* Purchases Table */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th className="px-6 py-3">{t('date')}</th>
                            <th className="px-6 py-3">{t('itemName')}</th>
                            <th className="px-6 py-3">{t('category')}</th>
                            <th className="px-6 py-3">{t('supplier')}</th>
                            <th className="px-6 py-3">{t('cost')}</th>
                            <th className="px-6 py-3 text-center">{t('invoiceImage')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {purchases.slice().reverse().map(purchase => (
                            <tr key={purchase.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <td className="px-6 py-4">{purchase.date}</td>
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                    {purchase.itemName}
                                    {purchase.notes && <div className="text-xs text-gray-500 mt-1">{purchase.notes}</div>}
                                </td>
                                <td className="px-6 py-4">
                                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
                                        {t(purchase.category)}
                                    </span>
                                </td>
                                <td className="px-6 py-4">{purchase.supplier}</td>
                                <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">
                                    {formatCurrency(purchase.cost)}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    {purchase.invoiceImage ? (
                                        <button 
                                            onClick={() => viewInvoice(purchase.invoiceImage)}
                                            className="text-brand-green hover:text-brand-green-dark transition-colors"
                                            title={t('viewInvoice')}
                                        >
                                            <EyeIcon />
                                        </button>
                                    ) : (
                                        <span className="text-gray-300">-</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Purchase Modal */}
            <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title={t('addPurchase')}>
                <form onSubmit={handleAddSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('itemName')}</label>
                            <input
                                type="text"
                                value={newPurchase.itemName}
                                onChange={e => setNewPurchase({...newPurchase, itemName: e.target.value})}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('category')}</label>
                            <select
                                value={newPurchase.category}
                                onChange={e => setNewPurchase({...newPurchase, category: e.target.value as any})}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            >
                                <option value="Equipment">{t('Equipment')}</option>
                                <option value="Seeds">{t('Seeds')}</option>
                                <option value="Fertilizers">{t('Fertilizers')}</option>
                                <option value="Fuel">{t('Fuel')}</option>
                                <option value="Maintenance">{t('Maintenance')}</option>
                                <option value="Other">{t('Other')}</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('cost')}</label>
                            <input
                                type="number"
                                value={newPurchase.cost}
                                onChange={e => setNewPurchase({...newPurchase, cost: Number(e.target.value)})}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('date')}</label>
                            <input
                                type="date"
                                value={newPurchase.date}
                                onChange={e => setNewPurchase({...newPurchase, date: e.target.value})}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('supplier')}</label>
                        <input
                            type="text"
                            value={newPurchase.supplier}
                            onChange={e => setNewPurchase({...newPurchase, supplier: e.target.value})}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('notes')}</label>
                        <textarea
                            value={newPurchase.notes}
                            onChange={e => setNewPurchase({...newPurchase, notes: e.target.value})}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            rows={2}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('uploadInvoice')}</label>
                        <div className="flex items-center justify-center w-full">
                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600 transition-colors">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <PaperClipIcon className="w-8 h-8 mb-3 text-gray-500 dark:text-gray-400" />
                                    <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG (MAX. 800x400px)</p>
                                </div>
                                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                            </label>
                        </div>
                        {newPurchase.invoiceImage && (
                            <p className="mt-2 text-sm text-green-600">Image selected successfully!</p>
                        )}
                    </div>

                    <div className="flex justify-end space-x-2 rtl:space-x-reverse pt-2">
                        <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded">{t('cancel')}</button>
                        <button type="submit" className="px-4 py-2 bg-brand-green text-white rounded">{t('save')}</button>
                    </div>
                </form>
            </Modal>

            {/* View Invoice Modal */}
            <Modal isOpen={isInvoiceModalOpen} onClose={() => setIsInvoiceModalOpen(false)} title={t('viewInvoice')}>
                <div className="flex justify-center bg-gray-100 dark:bg-gray-900 rounded p-4">
                    {selectedInvoice && (
                        <img src={selectedInvoice} alt="Invoice" className="max-w-full max-h-[70vh] object-contain rounded shadow" />
                    )}
                </div>
            </Modal>
        </div>
    );
};

export default PurchasesPage;
