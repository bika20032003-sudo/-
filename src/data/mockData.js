// بيانات المشروع التشغيلية - إدارة أعمال الطريق (خالية تماماً وجاهزة للإدخال الفعلي)

export const initialDailySummary = {
  workingEquipment: { total: 0, phase1: 0, phase2: 0, max: 0 },
  stoppedEquipment: { total: 0, phase1: 0, phase2: 0 },
  operatingHours: { total: 0, phase1: 0, phase2: 0, change: '0%' },
  fuelConsumption: { total: 0, phase1: 0, phase2: 0, change: '0%' },
  totalProduction: { total: 0, phase1: 0, phase2: 0, change: '0%' }
};

export const solarTrend7Days = [];
export const solarByEquipmentType = [];

export const OFFICIAL_BASELINE_FUEL_REPORT = null;

export const initialRecentReports = [];
export const initialAlerts = [];
export const initialTomorrowPlan = [];
export const initialEquipment = [];
export const initialEquipmentList = initialEquipment;
export const initialCrushers = [];
export const initialCrusherStocks = [];
export const initialFuelLogs = [];

export const initialRoadProgress = [
  // Phase 1 (المرحلة الأولى)
  { id: 1, sector: 'المرحلة الأولى', itemName: 'طبقة إعادة التدوير (FDR)', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 2, sector: 'المرحلة الأولى', itemName: 'رش طبقة التشريب (MCO)', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 3, sector: 'المرحلة الأولى', itemName: 'طبقة الاسفلت المحسن', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 4, sector: 'المرحلة الأولى', itemName: 'فرمة اولي بدون اسمنت(FDR)', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 5, sector: 'المرحلة الأولى', itemName: 'طبقة أساس حبيبي', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 6, sector: 'المرحلة الأولى', itemName: 'الطريق الخدمي', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  // Phase 2 (المرحلة الثانية)
  { id: 7, sector: 'المرحلة الثانية', itemName: 'طبقة إعادة التدوير (FDR)', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 8, sector: 'المرحلة الثانية', itemName: 'رش طبقة التشريب (MCO)', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 9, sector: 'المرحلة الثانية', itemName: 'طبقة الاسفلت المحسن', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 10, sector: 'المرحلة الثانية', itemName: 'فرمة اولي بدون اسمنت(FDR)', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 11, sector: 'المرحلة الثانية', itemName: 'طبقة أساس حبيبي', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 12, sector: 'المرحلة الثانية', itemName: 'الطريق الخدمي', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' }
];

// Clean empty Executive Progress template (خالي تماماً)
export const initialExecutiveData = {
  projectName: 'إدارة أعمال الطريق',
  reportTitle: 'الموقف التنفيذي',
  contractValue: 0,
  currency: 'دينار',
  reportDate: '',
  reportNumber: '',
  basicTotals: { executedValue: 0, percentage: 0 },
  additionalTotals: { executedValue: 0 },
  grandTotals: {
    contractValue: 0,
    totalExecutedValue: 0,
    totalRemainingValue: 0,
    overallFinancialPercentage: 0,
    basicItemsPercentage: 0
  },
  basicItems: [],
  additionalItems: [],
  signatories: {
    preparedBy: 'جهاز الإشراف الميداني',
    projectManager: 'مدير المشروع',
    headOfSupervision: 'رئيس جهاز الإشراف'
  }
};
