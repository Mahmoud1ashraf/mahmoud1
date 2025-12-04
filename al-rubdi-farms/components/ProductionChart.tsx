
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';

const ProductionChart: React.FC = () => {
  const { productionData } = useData();
  const { t } = useLanguage();

  return (
    <div className="bg-white p-6 rounded-xl shadow-md h-96">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={productionData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="season" />
          <YAxis />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.8)',
              borderRadius: '0.5rem',
              borderColor: '#DAA520'
            }}
          />
          <Legend />
          <Bar dataKey="production" name={t('production')} fill="#556B2F" radius={[4, 4, 0, 0]}/>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductionChart;
