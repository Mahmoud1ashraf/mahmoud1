
import React from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';

const ResourceTable: React.FC = () => {
    const { resources } = useData();
    const { t } = useLanguage();

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('resourceName')}</th>
                            <th scope="col" className="px-6 py-3">{t('quantity')}</th>
                            <th scope="col" className="px-6 py-3">{t('lowStockAlert')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resources.slice(0, 4).map((resource) => {
                            const isLowStock = resource.quantity < resource.threshold;
                            return (
                                <tr key={resource.id} className="bg-white border-b hover:bg-gray-50">
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                        {resource.name}
                                    </th>
                                    <td className="px-6 py-4">
                                        {resource.quantity} {resource.unit}
                                    </td>
                                    <td className="px-6 py-4">
                                        {isLowStock ? (
                                            <span className="flex items-center text-red-500">
                                                <AlertIcon className="w-4 h-4 mr-1 rtl:ml-1 rtl:mr-0" />
                                                منخفض
                                            </span>
                                        ) : (
                                            <span className="text-green-500">-</span>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <div className="mt-4 text-center">
                <a href="#" className="font-medium text-brand-green hover:underline">
                    {t('viewAll')}
                </a>
            </div>
        </div>
    );
}

const AlertIcon = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);


export default ResourceTable;
