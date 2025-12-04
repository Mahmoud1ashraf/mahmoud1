
import React from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';

const getAttendanceBadge = (status: 'Present' | 'Absent' | 'Leave') => {
    switch(status) {
        case 'Present': return 'bg-green-100 text-green-800';
        case 'Absent': return 'bg-red-100 text-red-800';
        case 'Leave': return 'bg-yellow-100 text-yellow-800';
    }
}

const WorkerTable: React.FC = () => {
    const { workers, farms } = useData();
    const { t } = useLanguage();

    const getFarmName = (farmId: number) => {
        return farms.find(f => f.id === farmId)?.name || 'N/A';
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('workerName')}</th>
                            <th scope="col" className="px-6 py-3">{t('farmAssigned')}</th>
                            <th scope="col" className="px-6 py-3">{t('attendance')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {workers.map((worker) => (
                            <tr key={worker.id} className="bg-white border-b hover:bg-gray-50">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                    {worker.name}
                                </th>
                                <td className="px-6 py-4">
                                    {getFarmName(worker.farmId)}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getAttendanceBadge(worker.attendance)}`}>
                                        {t(worker.attendance)}
                                    </span>
                                </td>
                            </tr>
                        ))}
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

export default WorkerTable;
