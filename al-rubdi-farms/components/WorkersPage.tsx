
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Worker } from '../types';
import Modal from './Modal';

const UsersIcon = ({ className = "h-8 w-8" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.995 5.995 0 0112 12.75a5.995 5.995 0 01-3 5.053m0 0A5.995 5.995 0 0112 12.75a5.995 5.995 0 013 5.053" /></svg>);
const UserCheckIcon = ({ className = "h-8 w-8" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const UserXIcon = ({ className = "h-8 w-8" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const EditIcon = ({ className = "w-5 h-5" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L16.732 3.732z" /></svg>);
const TrashIcon = ({ className = "w-5 h-5" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>);

const getStatusBadge = (status: Worker['status']) => {
    return status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
}

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; colorClass: string }> = ({ title, value, icon, colorClass }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md flex items-center space-x-4 rtl:space-x-reverse">
        <div className={`p-3 rounded-full ${colorClass}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
        </div>
    </div>
);

const WorkersPage: React.FC = () => {
    const { workers, farms, addWorker, updateWorker, deleteWorker } = useData();
    const { t } = useLanguage();

    const initialFormState: Omit<Worker, 'id' | 'attendance' | 'image'> = {
        name: '',
        idNumber: '',
        phone: '',
        farmId: farms.length > 0 ? farms[0].id : 0,
        hireDate: new Date().toISOString().split('T')[0],
        salary: 0,
        status: 'Active',
        unpaidMonths: 0,
        remainingMonths: 12,
        organizationId: undefined,
    };

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
    const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
    const [formData, setFormData] = useState(initialFormState);

    const totalWorkers = workers.length;
    const activeWorkers = workers.filter(w => w.status === 'Active').length;
    const inactiveWorkers = totalWorkers - activeWorkers;

    const handleOpenAddModal = () => {
        setModalMode('add');
        setSelectedWorker(null);
        setFormData(initialFormState);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (worker: Worker) => {
        setModalMode('edit');
        setSelectedWorker(worker);
        setFormData({
            name: worker.name,
            idNumber: worker.idNumber,
            phone: worker.phone,
            farmId: worker.farmId,
            hireDate: worker.hireDate,
            salary: worker.salary,
            status: worker.status,
            unpaidMonths: worker.unpaidMonths,
            remainingMonths: worker.remainingMonths,
            organizationId: worker.organizationId,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (workerId: number) => {
        if (window.confirm(t('areYouSure'))) {
            deleteWorker(workerId);
        }
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'salary' || name === 'farmId' ? Number(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (modalMode === 'add') {
            addWorker({
                ...formData,
                attendance: 'Present',
                image: `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 80) + 1}.jpg`,
            });
        } else if (selectedWorker) {
            updateWorker({
                ...selectedWorker,
                ...formData,
            });
        }
        setIsModalOpen(false);
    };

    const getFarmName = (farmId: number) => farms.find(f => f.id === farmId)?.name || 'N/A';

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-brand-green-dark dark:text-white">{t('workerManagement')}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title={t('totalWorkers')} value={totalWorkers} icon={<UsersIcon />} colorClass="bg-blue-100 text-blue-600" />
                <StatCard title={t('activeWorkers')} value={activeWorkers} icon={<UserCheckIcon />} colorClass="bg-green-100 text-green-600" />
                <StatCard title={t('inactiveWorkers')} value={inactiveWorkers} icon={<UserXIcon />} colorClass="bg-red-100 text-red-600" />
            </div>

            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-brand-green-dark dark:text-white">{t('allWorkers')}</h2>
                <button onClick={handleOpenAddModal} className="bg-brand-green hover:bg-brand-green-dark text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center space-x-2 rtl:space-x-reverse">
                    <span>➕</span>
                    <span>{t('addWorker')}</span>
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('workerName')}</th>
                            <th scope="col" className="px-6 py-3">{t('farmAssigned')}</th>
                            <th scope="col" className="px-6 py-3">{t('monthlySalary')}</th>
                            <th scope="col" className="px-6 py-3">{t('phone')}</th>
                            <th scope="col" className="px-6 py-3">{t('hireDate')}</th>
                            <th scope="col" className="px-6 py-3">{t('status')}</th>
                            <th scope="col" className="px-6 py-3">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {workers.map((worker) => (
                            <tr key={worker.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                                        <img className="h-10 w-10 rounded-full object-cover" src={worker.image} alt={worker.name} />
                                        <span>{worker.name}</span>
                                    </div>
                                </th>
                                <td className="px-6 py-4">{getFarmName(worker.farmId)}</td>
                                <td className="px-6 py-4">{new Intl.NumberFormat('ar-SA').format(worker.salary)} SAR</td>
                                <td className="px-6 py-4" dir="ltr">{worker.phone}</td>
                                <td className="px-6 py-4">{new Date(worker.hireDate).toLocaleDateString()}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(worker.status)}`}>
                                        {t(worker.status)}
                                    </span>
                                </td>
                                <td className="px-6 py-4 flex items-center space-x-2 rtl:space-x-reverse">
                                    <button onClick={() => handleOpenEditModal(worker)} className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300" title={t('edit')} aria-label={t('edit')}><EditIcon /></button>
                                    <button onClick={() => handleDelete(worker.id)} className="p-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300" title={t('delete')} aria-label={t('delete')}><TrashIcon /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={modalMode === 'add' ? t('addWorker') : t('editWorker')}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField label={t('workerName')} name="name" value={formData.name} onChange={handleFormChange} required />
                    <InputField label={t('workerIdNumber')} name="idNumber" value={formData.idNumber} onChange={handleFormChange} required />
                    <InputField label={t('phone')} name="phone" value={formData.phone} onChange={handleFormChange} required />
                    <InputField label={t('monthlySalary')} name="salary" type="number" value={formData.salary} onChange={handleFormChange} required />
                    <InputField label={t('hireDate')} name="hireDate" type="date" value={formData.hireDate} onChange={handleFormChange} required />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('farmAssigned')}</label>
                        <select name="farmId" value={formData.farmId} onChange={handleFormChange} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
                            {farms.map(farm => <option key={farm.id} value={farm.id}>{farm.name}</option>)}
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('status')}</label>
                        <select name="status" value={formData.status} onChange={handleFormChange} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
                            <option value="Active">{t('Active')}</option>
                            <option value="Inactive">{t('Inactive')}</option>
                        </select>
                    </div>
                    <div className="flex justify-end space-x-2 rtl:space-x-reverse pt-4">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded-md">{t('cancel')}</button>
                        <button type="submit" className="px-4 py-2 bg-brand-green text-white rounded-md">{t('save')}</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

const InputField: React.FC<{ label: string; name: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void; type?: string; required?: boolean }> = ({ label, name, value, onChange, type = 'text', required = false }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
        <input
            id={name}
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
    </div>
);

export default WorkersPage;
