
import React from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import FarmCard from './FarmCard';
import ProductionChart from './ProductionChart';
import FinancialSummary from './FinancialSummary';
import ResourceTable from './ResourceTable';
import WorkerTable from './WorkerTable';

const Dashboard: React.FC = () => {
  const { farms } = useData();
  const { t } = useLanguage();

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-green-dark mb-4">{t('farmStatus')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {farms.map(farm => (
            <FarmCard key={farm.id} farm={farm} />
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-brand-green-dark mb-4">{t('productionChart')}</h2>
            <ProductionChart />
        </div>
        <div>
            <h2 className="text-2xl font-bold text-brand-green-dark mb-4">{t('financialSummary')}</h2>
            <FinancialSummary />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-brand-green-dark mb-4">{t('resourceManagement')}</h2>
          <ResourceTable />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-brand-green-dark mb-4">{t('workerManagement')}</h2>
          <WorkerTable />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
