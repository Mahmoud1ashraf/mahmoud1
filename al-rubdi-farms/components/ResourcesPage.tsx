
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Resource } from '../types';
import Modal from './Modal';

const AlertIcon = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

const ResourcesPage: React.FC = () => {
    const { resources, addResource } = useData();
    const { t } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [newResource, setNewResource] = useState<Omit<Resource, 'id' | 'lastUpdated'>>({
        name: '',
        quantity: 0,
        unit: 'kg',
        threshold: 0,
        category: 'Fertilizer',
    });

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        addResource({
            ...newResource,
            lastUpdated: new Date().toISOString().split('T')[0]
        });
        setIsModalOpen(false);
        setNewResource({ name: '', quantity: 0, unit: 'kg', threshold: 0, category: 'Fertilizer' });
    };

    return (
        <div className="space-y-6">
             <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-brand-green-dark dark:text-white">{t('allResources')}</h1>
                 <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-brand-green hover:bg-brand-green-dark text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    {t('addResource')}
                </button>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('resourceName')}</th>
                            <th scope="col" className="px-6 py-3">{t('category')}</th>
                            <th scope="col" className="px-6 py-3">{t('quantity')}</th>
                            <th scope="col" className="px-6 py-3">{t('threshold')}</th>
                            <th scope="col" className="px-6 py-3">{t('status')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resources.map((resource) => {
                             const isLowStock = resource.quantity < resource.threshold;
                            return (
                                <tr key={resource.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                                        {resource.name}
                                    </th>
                                    <td className="px-6 py-4">{resource.category}</td>
                                    <td className="px-6 py-4">{resource.quantity} {resource.unit}</td>
                                    <td className="px-6 py-4">{resource.threshold} {resource.unit}</td>
                                    <td className="px-6 py-4">
                                        {isLowStock ? (
                                            <span className="flex items-center text-red-500 font-semibold">
                                                <AlertIcon className="w-5 h-5 mr-1 rtl:ml-1 rtl:mr-0" />
                                                {t('lowStockAlert')}
                                            </span>
                                        ) : (
                                            <span className="text-green-500 font-semibold">OK</span>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('addResource')}>
                <form onSubmit={handleAdd} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('resourceName')}</label>
                        <input
                            type="text"
                            value={newResource.name}
                            onChange={e => setNewResource({ ...newResource, name: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('category')}</label>
                        <select
                            value={newResource.category}
                            onChange={e => setNewResource({ ...newResource, category: e.target.value as any })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        >
                            <option value="Fertilizer">Fertilizer</option>
                            <option value="Seed">Seed</option>
                            <option value="Equipment">Equipment</option>
                            <option value="Fuel">Fuel</option>
                        </select>
                    </div>
                    <div className="flex gap-4">
                         <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('quantity')}</label>
                            <input
                                type="number"
                                value={newResource.quantity}
                                onChange={e => setNewResource({ ...newResource, quantity: Number(e.target.value) })}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                required
                            />
                        </div>
                        <div className="flex-1">
                             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('unit')}</label>
                            <input
                                type="text"
                                value={newResource.unit}
                                onChange={e => setNewResource({ ...newResource, unit: e.target.value })}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('threshold')}</label>
                        <input
                            type="number"
                            value={newResource.threshold}
                            onChange={e => setNewResource({ ...newResource, threshold: Number(e.target.value) })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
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

export default ResourcesPage;
