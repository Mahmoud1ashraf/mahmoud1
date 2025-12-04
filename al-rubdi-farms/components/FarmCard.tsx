
import React from 'react';
import { Farm } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface FarmCardProps {
  farm: Farm;
}

const getStatusColor = (status: Farm['irrigationStatus']) => {
  switch (status) {
    case 'Active':
      return 'bg-green-100 text-green-800';
    case 'Scheduled':
      return 'bg-yellow-100 text-yellow-800';
    case 'Inactive':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const FarmCard: React.FC<FarmCardProps> = ({ farm }) => {
    const { t } = useLanguage();
  
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
            <div className="p-6">
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-brand-green-dark">{farm.name}</h3>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(farm.irrigationStatus)}`}>
                       {t(farm.irrigationStatus)}
                    </span>
                </div>
                <div className="mt-4 space-y-3 text-gray-600">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <AreaIcon/>
                        <span>{t('area')}: {farm.area} {t('hectare')}</span>
                    </div>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <CropIcon/>
                        <span>{t('cropType')}: {farm.crop}</span>
                    </div>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <WorkerIcon/>
                        <span>{t('workers')}: {farm.workerCount}</span>
                    </div>
                     <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <IrrigationIcon/>
                        <span>{t('irrigationStatus')}: {t(farm.irrigationStatus)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AreaIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-brown-light" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 0h-4m4 0l-5-5" /></svg>);
const CropIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-green-light" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 15.879l-1.414 1.414A2 2 0 0111.293 18H10V9.414a1 1 0 01.293-.707l2-2A1 1 0 0113.707 7H14v8.879z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a1 1 0 01.789 1.624l-3.193 4.8a1 1 0 01-1.54.001L12 12.43l-2.02 3.03a1 1 0 01-1.54-.001l-3.193-4.8A1 1 0 014.236 10H9v4a1 1 0 102 0v-4z"></path></svg>);
const WorkerIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>);
const IrrigationIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 14a2 2 0 012-2h10a2 2 0 012 2v2a2 2 0 01-2 2H7a2 2 0 01-2-2v-2z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v9m0 0l-3-3m3 3l3-3"></path></svg>);

export default FarmCard;
