
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import FarmCard from './FarmCard';
import Modal from './Modal';
import { Farm } from '../types';

const FarmsPage: React.FC = () => {
    const { farms, addFarm } = useData();
    const { t } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newFarm, setNewFarm] = useState<Omit<Farm, 'id'>>({
        name: '',
        area: 0,
        crop: '',
        irrigationStatus: 'Inactive',
        workerCount: 0,
        location: { lat: 0, lng: 0 },
        expenses: 0,
        revenue: 0,
        plantingDate: new Date().toISOString().split('T')[0],
        irrigationType: 'Manual',
        image: 'https://images.unsplash.com/photo-1581331202476-cb962c35e4b9?w=400',
    });

    const handleAddFarm = () => {
        if (newFarm.name && newFarm.area > 0 && newFarm.crop) {
            addFarm(newFarm);
            setIsModalOpen(false);
            // Reset form
             setNewFarm({
                name: '',
                area: 0,
                crop: '',
                irrigationStatus: 'Inactive',
                workerCount: 0,
                location: { lat: 0, lng: 0 },
                expenses: 0,
                revenue: 0,
                plantingDate: new Date().toISOString().split('T')[0],
                irrigationType: 'Manual',
                image: 'https://images.unsplash.com/photo-1581331202476-cb962c35e4b9?w=400',
            });
        } else {
            alert('Please fill all required fields');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-brand-green-dark dark:text-white">{t('allFarms')}</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-brand-green hover:bg-brand-green-dark text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    {t('addFarm')}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {farms.map(farm => (
                    <FarmCard key={farm.id} farm={farm} />
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('addFarm')}>
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder={t('farmName')}
                        value={newFarm.name}
                        onChange={(e) => setNewFarm({ ...newFarm, name: e.target.value })}
                        className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                    <input
                        type="number"
                        placeholder={t('farmArea')}
                        value={newFarm.area}
                        onChange={(e) => setNewFarm({ ...newFarm, area: Number(e.target.value) })}
                        className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                    <input
                        type="text"
                        placeholder={t('crop')}
                        value={newFarm.crop}
                        onChange={(e) => setNewFarm({ ...newFarm, crop: e.target.value })}
                        className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                    <div className="flex justify-end space-x-2 rtl:space-x-reverse">
                        <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded">{t('cancel')}</button>
                        <button onClick={handleAddFarm} className="px-4 py-2 bg-brand-green text-white rounded">{t('save')}</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default FarmsPage;
