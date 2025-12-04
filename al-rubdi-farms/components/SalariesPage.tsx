
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { WorkerLog, SalaryRecord } from '../types';
import Modal from './Modal';

// Mock function to determine financial level based on salary
const getFinancialLevel = (salary: number) => {
    if (salary > 4000) return 'excellent';
    if (salary > 2500) return 'good';
    return 'fair';
};

const SalariesPage: React.FC = () => {
    const { workers, workerLogs, addWorkerLog } = useData();
    const { t } = useLanguage();
    
    // Simulate current month state
    const [currentDate] = useState(new Date());
    const currentMonthStr = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

    // In a real app, this data would come from the backend or context history. 
    // Here we simulate it based on worker data.
    const [salaryRecords, setSalaryRecords] = useState<SalaryRecord[]>(
        workers.map(w => ({
            id: w.id,
            workerId: w.id,
            month: currentMonthStr,
            baseSalary: w.salary,
            bonus: 0,
            deductions: 0,
            status: 'Pending', // 'Paid' | 'Pending'
            notes: '',
        }))
    );

    const [isLogModalOpen, setIsLogModalOpen] = useState(false);
    const [newLog, setNewLog] = useState<Omit<WorkerLog, 'id' | 'isReminded'>>({
        workerId: workers.length > 0 ? workers[0].id : 0,
        title: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        reminderDate: '',
    });
    const [reminderEnabled, setReminderEnabled] = useState(false);


    const handleUpdateRecord = (id: number, field: string, value: any) => {
        setSalaryRecords(prev => prev.map(rec => 
            rec.id === id ? { ...rec, [field]: value } : rec
        ));
    };

    const handlePay = (id: number) => {
        handleUpdateRecord(id, 'status', 'Paid');
    };

    const handleAddLog = (e: React.FormEvent) => {
        e.preventDefault();
        addWorkerLog({
            ...newLog,
            isReminded: reminderEnabled
        });
        
        if (reminderEnabled) {
            alert(`Reminder scheduled for ${newLog.reminderDate} - SMS will be sent to owner.`);
        }

        setIsLogModalOpen(false);
        setNewLog({
             workerId: workers.length > 0 ? workers[0].id : 0,
             title: '',
             description: '',
             date: new Date().toISOString().split('T')[0],
             reminderDate: '',
        });
        setReminderEnabled(false);
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                 <h1 className="text-3xl font-bold text-brand-green-dark dark:text-white">{t('salaries')}</h1>
                 <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow text-gray-700 dark:text-gray-300 font-semibold">
                    {t('payrollMonth')}: {currentMonthStr}
                 </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-green-500 to-brand-green text-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-lg opacity-90">{t('totalExpenses')} ({t('monthlySalary')})</h3>
                    <p className="text-3xl font-bold mt-2">
                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'SAR' }).format(
                            salaryRecords.reduce((acc, curr) => acc + curr.baseSalary + curr.bonus - curr.deductions, 0)
                        )}
                    </p>
                </div>
                 <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-lg opacity-90">{t('activeWorkers')}</h3>
                    <p className="text-3xl font-bold mt-2">{workers.filter(w => w.status === 'Active').length}</p>
                </div>
                 <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-lg opacity-90">{t('paymentStatus')} ({t('Pending')})</h3>
                    <p className="text-3xl font-bold mt-2">{salaryRecords.filter(r => r.status === 'Pending').length}</p>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">{t('workerAffairs')}</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">{t('workerName')}</th>
                                <th scope="col" className="px-6 py-3">{t('financialLevel')}</th>
                                <th scope="col" className="px-6 py-3">{t('monthlySalary')}</th>
                                <th scope="col" className="px-6 py-3 w-24">{t('bonus')}</th>
                                <th scope="col" className="px-6 py-3 w-24">{t('deductions')}</th>
                                <th scope="col" className="px-6 py-3">{t('netSalary')}</th>
                                <th scope="col" className="px-6 py-3 text-center">{t('unpaidMonths')}</th>
                                <th scope="col" className="px-6 py-3 text-center">{t('remainingMonths')}</th>
                                <th scope="col" className="px-6 py-3">{t('status')}</th>
                                <th scope="col" className="px-6 py-3">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {workers.map((worker) => {
                                const record = salaryRecords.find(r => r.id === worker.id);
                                if (!record) return null;
                                const netSalary = record.baseSalary + record.bonus - record.deductions;
                                const level = getFinancialLevel(worker.salary);
                                
                                return (
                                    <tr key={worker.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
                                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap flex items-center gap-3">
                                            <img src={worker.image} alt={worker.name} className="w-8 h-8 rounded-full" />
                                            {worker.name}
                                        </th>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                                                level === 'excellent' ? 'bg-green-100 text-green-700' :
                                                level === 'good' ? 'bg-blue-100 text-blue-700' :
                                                'bg-yellow-100 text-yellow-700'
                                            }`}>
                                                {t(level as any)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">{worker.salary}</td>
                                        <td className="px-6 py-4">
                                            <input 
                                                type="number" 
                                                value={record.bonus} 
                                                onChange={(e) => handleUpdateRecord(record.id, 'bonus', Number(e.target.value))}
                                                className="w-20 p-1 border rounded text-center dark:bg-gray-700 dark:text-white"
                                                disabled={record.status === 'Paid'}
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <input 
                                                type="number" 
                                                value={record.deductions} 
                                                onChange={(e) => handleUpdateRecord(record.id, 'deductions', Number(e.target.value))}
                                                className="w-20 p-1 border rounded text-center dark:bg-gray-700 dark:text-white"
                                                disabled={record.status === 'Paid'}
                                            />
                                        </td>
                                        <td className="px-6 py-4 font-bold text-brand-green-dark dark:text-green-400">
                                            {netSalary}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {worker.unpaidMonths > 0 ? (
                                                <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-full">{worker.unpaidMonths}</span>
                                            ) : (
                                                <span className="text-gray-400">-</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${worker.remainingMonths < 3 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                                {worker.remainingMonths}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                                record.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                                {t(record.status)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {record.status === 'Pending' && (
                                                <button 
                                                    onClick={() => handlePay(worker.id)}
                                                    className="bg-brand-green hover:bg-brand-green-dark text-white text-xs px-3 py-1 rounded transition-colors"
                                                >
                                                    {t('payNow')}
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Worker Logs Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">{t('workerLog')}</h2>
                    <button 
                        onClick={() => setIsLogModalOpen(true)}
                        className="bg-brand-brown hover:bg-brand-brown-dark text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
                    >
                        <span>+</span> {t('addLog')}
                    </button>
                </div>
                
                <div className="space-y-4">
                    {workerLogs.length === 0 ? (
                         <p className="text-gray-500 text-center italic py-4">No logs available.</p>
                    ) : (
                        workerLogs.slice().reverse().map(log => {
                            const worker = workers.find(w => w.id === log.workerId);
                            return (
                                <div key={log.id} className="border-l-4 border-brand-green bg-gray-50 dark:bg-gray-700 p-4 rounded shadow-sm">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-bold text-gray-800 dark:text-white">{log.title}</h4>
                                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{log.description}</p>
                                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                                                <span>📅 {log.date}</span>
                                                <span className="font-semibold text-brand-green-dark dark:text-brand-green-light">👤 {worker?.name || 'Unknown Worker'}</span>
                                            </div>
                                        </div>
                                        {log.isReminded && (
                                            <div className="flex flex-col items-end">
                                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mb-1">SMS Active</span>
                                                <span className="text-xs text-gray-500">⏰ {log.reminderDate}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Add Log Modal */}
            <Modal isOpen={isLogModalOpen} onClose={() => setIsLogModalOpen(false)} title={t('addLog')}>
                <form onSubmit={handleAddLog} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('workerName')}</label>
                        <select 
                            value={newLog.workerId}
                            onChange={(e) => setNewLog({ ...newLog, workerId: Number(e.target.value) })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        >
                            {workers.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('logTitle')}</label>
                        <input
                            type="text"
                            value={newLog.title}
                            onChange={(e) => setNewLog({ ...newLog, title: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            required
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('logDescription')}</label>
                        <textarea
                            value={newLog.description}
                            onChange={(e) => setNewLog({ ...newLog, description: e.target.value })}
                            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            rows={3}
                            required
                        />
                    </div>
                     <div className="flex items-center gap-4 bg-gray-100 dark:bg-gray-700 p-3 rounded">
                        <input
                            type="checkbox"
                            id="reminder"
                            checked={reminderEnabled}
                            onChange={(e) => setReminderEnabled(e.target.checked)}
                            className="w-4 h-4 text-brand-green rounded"
                        />
                        <label htmlFor="reminder" className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('setReminder')}</label>
                    </div>
                    {reminderEnabled && (
                         <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('reminderDate')}</label>
                            <input
                                type="datetime-local"
                                value={newLog.reminderDate}
                                onChange={(e) => setNewLog({ ...newLog, reminderDate: e.target.value })}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                required={reminderEnabled}
                            />
                        </div>
                    )}
                    <div className="flex justify-end space-x-2 rtl:space-x-reverse pt-2">
                        <button type="button" onClick={() => setIsLogModalOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded">{t('cancel')}</button>
                        <button type="submit" className="px-4 py-2 bg-brand-green text-white rounded">{t('save')}</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default SalariesPage;
