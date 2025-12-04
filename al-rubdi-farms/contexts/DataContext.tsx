
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Farm, Worker, Resource, Crop, ProductionData, FinancialTransaction, Organization, WorkerLog, Purchase } from '../types';
import { initialFarms, initialWorkers, initialResources, initialCrops, productionData as initialProductionData, initialFinancialTransactions, initialOrganizations, initialWorkerLogs, initialPurchases } from '../constants/data';

interface DataContextType {
  farms: Farm[];
  workers: Worker[];
  resources: Resource[];
  crops: Crop[];
  productionData: ProductionData[];
  financialTransactions: FinancialTransaction[];
  organizations: Organization[];
  workerLogs: WorkerLog[];
  purchases: Purchase[];
  addFarm: (farm: Omit<Farm, 'id'>) => void;
  addWorker: (worker: Omit<Worker, 'id'>) => void;
  updateWorker: (worker: Worker) => void;
  deleteWorker: (workerId: number) => void;
  addResource: (resource: Omit<Resource, 'id'>) => void;
  addTransaction: (transaction: Omit<FinancialTransaction, 'id'>) => void;
  addOrganization: (org: Omit<Organization, 'id'>) => void;
  updateOrganization: (org: Organization) => void;
  addWorkerLog: (log: Omit<WorkerLog, 'id'>) => void;
  addPurchase: (purchase: Omit<Purchase, 'id'>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [farms, setFarms] = useState<Farm[]>(initialFarms);
  const [workers, setWorkers] = useState<Worker[]>(initialWorkers);
  const [resources, setResources] = useState<Resource[]>(initialResources);
  const [crops, setCrops] = useState<Crop[]>(initialCrops);
  const [productionData, setProductionData] = useState<ProductionData[]>(initialProductionData);
  const [financialTransactions, setFinancialTransactions] = useState<FinancialTransaction[]>(initialFinancialTransactions);
  const [organizations, setOrganizations] = useState<Organization[]>(initialOrganizations);
  const [workerLogs, setWorkerLogs] = useState<WorkerLog[]>(initialWorkerLogs);
  const [purchases, setPurchases] = useState<Purchase[]>(initialPurchases);

  const addFarm = (farm: Omit<Farm, 'id'>) => {
    setFarms(prev => [...prev, { ...farm, id: Date.now() }]);
  };

  const addWorker = (worker: Omit<Worker, 'id'>) => {
    setWorkers(prev => [...prev, { ...worker, id: Date.now() }]);
    
    // If worker is added to an organization, update organization count
    if (worker.organizationId) {
        setOrganizations(prev => prev.map(org => 
            org.id === worker.organizationId 
            ? { ...org, workerCount: org.workerCount + 1 }
            : org
        ));
    }
    // If worker is added to a farm, update farm worker count
    if (worker.farmId) {
        setFarms(prev => prev.map(farm => 
            farm.id === worker.farmId 
            ? { ...farm, workerCount: farm.workerCount + 1 }
            : farm
        ));
    }
  };

  const updateWorker = (workerToUpdate: Worker) => {
    setWorkers(prev => prev.map(worker => worker.id === workerToUpdate.id ? workerToUpdate : worker));
  };

  const deleteWorker = (workerId: number) => {
    setWorkers(prev => prev.filter(worker => worker.id !== workerId));
  };
  
  const addResource = (resource: Omit<Resource, 'id'>) => {
    setResources(prev => [...prev, { ...resource, id: Date.now() }]);
  };

  const addTransaction = (transaction: Omit<FinancialTransaction, 'id'>) => {
    setFinancialTransactions(prev => [...prev, { ...transaction, id: Date.now() }]);
  };

  const addOrganization = (org: Omit<Organization, 'id'>) => {
      setOrganizations(prev => [...prev, { ...org, id: Date.now() }]);
  };

  const updateOrganization = (updatedOrg: Organization) => {
      setOrganizations(prev => prev.map(org => org.id === updatedOrg.id ? updatedOrg : org));
  };

  const addWorkerLog = (log: Omit<WorkerLog, 'id'>) => {
      setWorkerLogs(prev => [...prev, { ...log, id: Date.now() }]);
  };

  const addPurchase = (purchase: Omit<Purchase, 'id'>) => {
      setPurchases(prev => [...prev, { ...purchase, id: Date.now() }]);
      
      // Automatically add to financial transactions as an expense
      addTransaction({
          type: 'Expense',
          description: `شراء: ${purchase.itemName} (${purchase.supplier})`,
          amount: purchase.cost,
          date: purchase.date,
          farmId: farms.length > 0 ? farms[0].id : 0 // Default to first farm or handle generally
      });
  };

  const value = {
    farms,
    workers,
    resources,
    crops,
    productionData,
    financialTransactions,
    organizations,
    workerLogs,
    purchases,
    addFarm,
    addWorker,
    updateWorker,
    deleteWorker,
    addResource,
    addTransaction,
    addOrganization,
    updateOrganization,
    addWorkerLog,
    addPurchase
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
