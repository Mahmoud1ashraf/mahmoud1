
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Organization, Worker } from '../types';
import Modal from './Modal';

const EditIcon = ({ className = "w-5 h-5" }) => (<svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L16.732 3.732z" /></svg>);

const OrganizationsPage: React.FC = () => {
    const { organizations, workers, addOrganization, updateOrganization, addWorker } = useData();
    const { t } = useLanguage();
    
    // Modal states
    const [isOrgModalOpen, setIsOrgModalOpen] = useState(false);
    const [orgModalMode, setOrgModalMode] = useState<'add' | 'edit'>('add');
    const [selectedOrgToEdit, setSelectedOrgToEdit] = useState<Organization | null>(null);

    const [isAddWorkerModalOpen, setIsAddWorkerModalOpen] = useState(false);
    const [selectedOrgId, setSelectedOrgId] = useState<number | null>(null);

    // Form data states
    const [orgFormData, setOrgFormData] = useState<Omit<Organization, 'id'>>({
        name: '',
        type: '',
        workerCount: 0,
        image: 'https://images.unsplash.com/photo-1581094794329-cd119277f378?w=400',
    });

    const [newWorker, setNewWorker] = useState<Omit<Worker, 'id' | 'attendance' | 'image' | 'status'>>({
        name: '',
        idNumber: '',
        phone: '',
        salary: 0,
        hireDate: new Date().toISOString().split('T')[0],
        unpaidMonths: 0,
        remainingMonths: 12,
    });

    // Handlers for Organization
    const handleOpenAddOrg = () => {
        setOrgModalMode('add');
        setOrgFormData({ 
            name: '', 
            type: '', 
            workerCount: 0, 
            image: 'https://images.unsplash.com/photo-1581094794329-cd119277f378?w=400' 
        });
        setIsOrgModalOpen(true);
    };

    const handleOpenEditOrg = (org: Organization) => {
        setOrgModalMode('edit');
        setSelectedOrgToEdit(org);
        setOrgFormData({ 
            name: org.name, 
            type: org.type, 
            workerCount: org.workerCount, 
            image: org.image 
        });
        setIsOrgModalOpen(true);
    };

    const handleOrgSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (orgModalMode === 'add') {
            addOrganization(orgFormData);
        } else if (orgModalMode === 'edit' && selectedOrgToEdit) {
            updateOrganization({
                ...selectedOrgToEdit,
                ...orgFormData
            });
        }
        setIsOrgModalOpen(false);
    };

    // Handlers for Worker
    const handleAddWorker = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedOrgId) {
            addWorker({
                ...newWorker,
                organizationId: selectedOrgId,
                status: 'Active',
                attendance: 'Present',
                image: `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 80) + 1}.jpg`,
            });
            setIsAddWorkerModalOpen(false);
            setNewWorker({ name: '', idNumber: '', phone: '', salary: 0, hireDate: new Date().toISOString().split('T')[0], unpaidMonths: 0, remainingMonths: 12 });
        }
    };

    const openAddWorkerModal = (orgId: number) => {
        setSelectedOrgId(orgId);
        setIsAddWorkerModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-brand-green-dark dark:text-white">{t('myOrganizations')}</h1>
                <button
                    onClick={handleOpenAddOrg}
                    className="bg-brand-green hover:bg-brand-green-dark text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    {t('addOrganization')}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {organizations.map(org => (
                    <div key={org.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden relative group">
                        <div className="h-32 bg-cover bg-center relative" style={{ backgroundImage: `url(${org.image})` }}>
                            <div className="h-full w-full bg-black bg-opacity-30 flex items-center justify-center">
                                <h3 className="text-2xl font-bold text-white shadow-md">{org.name}</h3>
                            </div>
                            <button 
                                onClick={() => handleOpenEditOrg(org)}
                                className="absolute top-2 right-2 rtl:left-2 rtl:right-auto bg-white/80 p-2 rounded-full text-gray-700 hover:bg-white transition-colors shadow-sm"
                                aria-label={t('edit')}
                            >
                                <EditIcon className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="p-6">
                             <div className="flex justify-between items-center mb-4">
                                <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800">
                                    {org.type}
                                </span>
                                <span className="text-gray-600 dark:text-gray-300 font-medium">{org.workerCount} {t('workers')}</span>
                            </div>
                            
                            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                <div className="flex justify-between items-center mb-2">
                                    <h4 className="font-semibold text-gray-800 dark:text-white">{t('workers')}</h4>
                                    <button 
                                        onClick={() => openAddWorkerModal(org.id)}
                                        className="text-sm text-brand-green hover:underline"
                                    >
                                        + {t('addWorkerToOrg')}
                                    </button>
                                </div>
                                <div className="space-y-2 max-h-40 overflow-y-auto">
                                    {workers.filter(w => w.organizationId === org.id).length === 0 ? (
                                        <p className="text-sm text-gray-400 italic text-center py-2">{t('noOrganization')}</p>
                                    ) : (
                                        workers.filter(w => w.organizationId === org.id).map(w => (
                                            <div key={w.id} className="flex items-center space-x-3 rtl:space-x-reverse bg-gray-50 dark:bg-gray-700 p-2 rounded">
                                                <img src={w.image} alt={w.name} className="w-8 h-8 rounded-full" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-800 dark:text-white">{w.name}</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">{w.phone}</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit Organization Modal */}
            <Modal isOpen={isOrgModalOpen} onClose={() => setIsOrgModalOpen(false)} title={orgModalMode === 'add' ? t('addOrganization') : t('editOrganization')}>
                <form onSubmit={handleOrgSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('organizationName')}</label>
                        <input
                            type="text"
                            value={orgFormData.name}
                            onChange={(e) => setOrgFormData({ ...orgFormData, name: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('organizationType')}</label>
                         <input
                            type="text"
                            value={orgFormData.type}
                            onChange={(e) => setOrgFormData({ ...orgFormData, type: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('organizationImage')}</label>
                         <input
                            type="text"
                            value={orgFormData.image}
                            onChange={(e) => setOrgFormData({ ...orgFormData, image: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            placeholder="https://..."
                        />
                    </div>
                     <div className="flex justify-end space-x-2 rtl:space-x-reverse pt-2">
                        <button type="button" onClick={() => setIsOrgModalOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded">{t('cancel')}</button>
                        <button type="submit" className="px-4 py-2 bg-brand-green text-white rounded">{t('save')}</button>
                    </div>
                </form>
            </Modal>

            {/* Add Worker to Org Modal */}
            <Modal isOpen={isAddWorkerModalOpen} onClose={() => setIsAddWorkerModalOpen(false)} title={t('addWorkerToOrg')}>
                <form onSubmit={handleAddWorker} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('workerName')}</label>
                        <input
                            type="text"
                            value={newWorker.name}
                            onChange={(e) => setNewWorker({ ...newWorker, name: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('workerIdNumber')}</label>
                        <input
                            type="text"
                            value={newWorker.idNumber}
                            onChange={(e) => setNewWorker({ ...newWorker, idNumber: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('phone')}</label>
                        <input
                            type="text"
                            value={newWorker.phone}
                            onChange={(e) => setNewWorker({ ...newWorker, phone: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('monthlySalary')}</label>
                        <input
                            type="number"
                            value={newWorker.salary}
                            onChange={(e) => setNewWorker({ ...newWorker, salary: Number(e.target.value) })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                    <div className="flex gap-4">
                         <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('unpaidMonths')}</label>
                            <input
                                type="number"
                                value={newWorker.unpaidMonths}
                                onChange={(e) => setNewWorker({ ...newWorker, unpaidMonths: Number(e.target.value) })}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                         <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('remainingMonths')}</label>
                            <input
                                type="number"
                                value={newWorker.remainingMonths}
                                onChange={(e) => setNewWorker({ ...newWorker, remainingMonths: Number(e.target.value) })}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                    </div>
                     <div className="flex justify-end space-x-2 rtl:space-x-reverse pt-2">
                        <button type="button" onClick={() => setIsAddWorkerModalOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded">{t('cancel')}</button>
                        <button type="submit" className="px-4 py-2 bg-brand-green text-white rounded">{t('save')}</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default OrganizationsPage;
