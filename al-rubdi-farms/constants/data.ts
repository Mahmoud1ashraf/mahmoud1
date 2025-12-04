
import { Farm, Worker, Resource, Crop, ProductionData, FinancialTransaction, Organization, WorkerLog, Purchase } from '../types';

export const initialFarms: Farm[] = [
  { id: 1, name: 'مزرعة النخيل', area: 50, crop: 'تمور', irrigationStatus: 'Active', workerCount: 15, location: { lat: 24.7136, lng: 46.6753 }, expenses: 150000, revenue: 250000, plantingDate: '2023-03-01', irrigationType: 'Automatic', image: 'https://images.unsplash.com/photo-1581331202476-cb962c35e4b9?w=400' },
  { id: 2, name: 'مزرعة القمح الذهبي', area: 120, crop: 'قمح', irrigationStatus: 'Scheduled', workerCount: 25, location: { lat: 26.3543, lng: 43.9750 }, expenses: 320000, revenue: 450000, plantingDate: '2023-11-15', irrigationType: 'Automatic', image: 'https://images.unsplash.com/photo-1507633698032-a873b3e564d4?w=400' },
  { id: 3, name: 'مزرعة الخضروات الطازجة', area: 30, crop: 'طماطم وخيار', irrigationStatus: 'Active', workerCount: 12, location: { lat: 21.4225, lng: 39.8262 }, expenses: 90000, revenue: 130000, plantingDate: '2024-02-10', irrigationType: 'Manual', image: 'https://images.unsplash.com/photo-1598515753133-7b24386cc632?w=400' },
  { id: 4, name: 'مزرعة الزيتون المبارك', area: 75, crop: 'زيتون', irrigationStatus: 'Inactive', workerCount: 18, location: { lat: 29.3117, lng: 47.9718 }, expenses: 180000, revenue: 220000, plantingDate: '2022-10-05', irrigationType: 'Manual', image: 'https://images.unsplash.com/photo-1627602653242-a00350c3865c?w=400' },
];

export const initialOrganizations: Organization[] = [
    { id: 1, name: 'مؤسسة الربدي للمقاولات الزراعية', type: 'مقاولات', workerCount: 10, image: 'https://images.unsplash.com/photo-1581094794329-cd119277f378?w=400' },
    { id: 2, name: 'شركة التوريد والخدمات', type: 'خدمات لوجستية', workerCount: 5, image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400' }
];

export const initialWorkers: Worker[] = [
  { id: 101, name: 'أحمد علي', idNumber: '1234567890', salary: 3000, farmId: 1, attendance: 'Present', phone: '0501234567', hireDate: '2022-01-15', status: 'Active', image: 'https://randomuser.me/api/portraits/men/1.jpg', unpaidMonths: 0, remainingMonths: 12 },
  { id: 102, name: 'محمد عبدالله', idNumber: '0987654321', salary: 2800, farmId: 2, attendance: 'Present', phone: '0537654321', hireDate: '2021-11-20', status: 'Active', image: 'https://randomuser.me/api/portraits/men/2.jpg', unpaidMonths: 1, remainingMonths: 8 },
  { id: 103, name: 'فاطمة خالد', idNumber: '1122334455', salary: 3200, farmId: 1, attendance: 'Leave', phone: '0555123456', hireDate: '2022-05-10', status: 'Active', image: 'https://randomuser.me/api/portraits/women/3.jpg', unpaidMonths: 0, remainingMonths: 20 },
  { id: 104, name: 'حسن محمود', idNumber: '5566778899', salary: 2900, farmId: 3, attendance: 'Present', phone: '0509876543', hireDate: '2023-02-01', status: 'Inactive', image: 'https://randomuser.me/api/portraits/men/4.jpg', unpaidMonths: 2, remainingMonths: 4 },
  { id: 105, name: 'علي حسين', idNumber: '9988776655', salary: 3100, farmId: 2, attendance: 'Absent', phone: '0541122334', hireDate: '2020-09-01', status: 'Active', image: 'https://randomuser.me/api/portraits/men/5.jpg', unpaidMonths: 0, remainingMonths: 2 },
  { id: 106, name: 'خالد يوسف', idNumber: '7788990011', salary: 4500, organizationId: 1, attendance: 'Present', phone: '0561122334', hireDate: '2021-05-15', status: 'Active', image: 'https://randomuser.me/api/portraits/men/12.jpg', unpaidMonths: 0, remainingMonths: 15 },
];

export const initialWorkerLogs: WorkerLog[] = [
    { id: 1, workerId: 101, title: 'تجديد إقامة', description: 'يجب تجديد الإقامة قبل نهاية الشهر', date: '2023-10-15', reminderDate: '2023-10-25', isReminded: true },
    { id: 2, workerId: 106, title: 'صرف مستحقات', description: 'تسليم مكافأة نهاية المشروع', date: '2023-10-20', reminderDate: '2023-10-21', isReminded: false },
];

export const initialResources: Resource[] = [
  { id: 201, name: 'سماد نيتروجيني', quantity: 500, unit: 'كجم', threshold: 100, category: 'Fertilizer', lastUpdated: '2024-05-01' },
  { id: 202, name: 'بذور قمح', quantity: 2000, unit: 'كجم', threshold: 500, category: 'Seed', lastUpdated: '2024-04-20' },
  { id: 203, name: 'وقود ديزل', quantity: 150, unit: 'لتر', threshold: 300, category: 'Fuel', lastUpdated: '2024-05-10' },
  { id: 204, name: 'مبيد حشري', quantity: 80, unit: 'لتر', threshold: 20, category: 'Fertilizer', lastUpdated: '2024-05-05' },
  { id: 205, name: 'جرار زراعي', quantity: 3, unit: 'قطعة', threshold: 1, category: 'Equipment', lastUpdated: '2024-01-15' },
  { id: 206, name: 'بذور طماطم', quantity: 50, unit: 'كجم', threshold: 10, category: 'Seed', lastUpdated: '2024-03-12' },
];

export const initialCrops: Crop[] = [
  { id: 301, name: 'تمور سكري', quantity: 10, plantingDate: '2023-03-15', harvestDate: '2023-09-20', farmId: 1 },
  { id: 302, name: 'قمح', quantity: 500, plantingDate: '2022-11-01', harvestDate: '2023-04-15', farmId: 2 },
  { id: 303, name: 'طماطم', quantity: 5, plantingDate: '2023-05-10', harvestDate: '2023-08-01', farmId: 3 },
];

export const productionData: ProductionData[] = [
    { season: 'شتاء 2022', production: 450 },
    { season: 'ربيع 2023', production: 600 },
    { season: 'صيف 2023', production: 350 },
    { season: 'خريف 2023', production: 520 },
    { season: 'شتاء 2023', production: 480 },
    { season: 'ربيع 2024', production: 650 },
];

export const initialFinancialTransactions: FinancialTransaction[] = [
  { id: 401, type: 'Revenue', description: 'بيع محصول تمور', amount: 50000, date: '2023-10-05', farmId: 1 },
  { id: 402, type: 'Expense', description: 'شراء أسمدة', amount: 15000, date: '2023-10-02', farmId: 1 },
  { id: 403, type: 'Revenue', description: 'بيع محصول قمح', amount: 120000, date: '2023-05-20', farmId: 2 },
  { id: 404, type: 'Expense', description: 'رواتب العمال - أبريل', amount: 70000, date: '2023-04-28', farmId: 2 },
  { id: 405, type: 'Expense', description: 'صيانة معدات', amount: 25000, date: '2023-06-15', farmId: 4 },
  { id: 406, type: 'Revenue', description: 'بيع خضروات', amount: 30000, date: '2023-08-11', farmId: 3 },
];

export const initialPurchases: Purchase[] = [
    { id: 1, itemName: 'مضخة مياه', cost: 5000, category: 'Equipment', supplier: 'شركة الزراعة الحديثة', date: '2023-10-01', invoiceImage: null, notes: 'ضمان سنتين' },
    { id: 2, itemName: 'أسمدة عضوية', cost: 2000, category: 'Fertilizers', supplier: 'مؤسسة التنمية', date: '2023-10-05', invoiceImage: null, notes: '' },
];
