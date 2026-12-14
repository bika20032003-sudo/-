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

export const OFFICIAL_BASELINE_ROAD_DAILY_REPORT = {
  id: 'road-daily-2026-10-24',
  title: 'تقرير أعمال يوم السبت 24 - 10 - 2026',
  projectName: 'إدارة أعمال الطريق',
  sector: 'المسار العام للطريق',
  reportTitle: 'تقرير أعمال يوم السبت 24 - 10 - 2026',
  reportDate: '2026-10-24',
  dateFormatted: '2026-10-24',
  date: '2026-10-24T00:00:00.000Z',
  dayName: 'السبت',
  reportNumber: 'ROAD-REP-24.10.2026',
  reportType: 'تقرير أعمال الطريق اليومي',
  reportCategory: 'road',
  isRoadProgressReport: true,
  status: 'approved',
  sectorDirector: 'مهندس مشرف (المرحلة الأولى)',
  ownerRepresentative: '',
  createdByName: 'مهندس مشرف (المرحلة الأولى)',
  uploadedBy: 'مهندس مشرف (المرحلة الأولى)',
  items: [
    {
      id: 1,
      itemNumber: '1',
      item: 'أعمال فرم FDR بدون أسمنت',
      stationFrom: '242+200',
      stationTo: '242+500',
      length: '300.00',
      area: '3,300.00',
      notes: '—',
      noteHighlight: false
    },
    {
      id: 2,
      itemNumber: '2',
      item: 'أعمال فرم FDR بالأسمنت',
      stationFrom: '241+200',
      stationTo: '241+540',
      length: '340.00',
      area: '3,196.00',
      notes: 'بطول 1220 متر',
      noteHighlight: false
    },
    {
      id: 3,
      itemNumber: '2',
      item: 'أعمال فرم FDR بالأسمنت',
      stationFrom: '241+620',
      stationTo: '242+500',
      length: '880.00',
      area: '8,272.00',
      notes: 'بطول 1220 متر',
      noteHighlight: false
    },
    {
      id: 4,
      itemNumber: '3',
      item: 'اعمال معالجه FDR بالمياه',
      stationFrom: '241+200',
      stationTo: '242+500',
      length: '1,220.00',
      area: '11,468.00',
      notes: '—',
      noteHighlight: false
    },
    {
      id: 5,
      itemNumber: '4',
      item: 'تسليم طبقة الأساس',
      stationFrom: '236+400',
      stationTo: '236+700',
      length: '300.00',
      area: '2,820.00',
      notes: 'معمل ومساحه',
      noteHighlight: true
    },
    {
      id: 6,
      itemNumber: '5',
      item: 'تشغيل طبقة الأساس',
      stationFrom: '236+700',
      stationTo: '237+900',
      length: '1,200.00',
      area: '10,944.00',
      notes: '—',
      noteHighlight: false
    },
    {
      id: 7,
      itemNumber: '6',
      item: 'أعمال طبقة اسفلت 6 سم',
      stationFrom: '233+280',
      stationTo: '234+420',
      length: '1,140.00',
      area: '10,260.00',
      notes: '—',
      noteHighlight: false
    },
    {
      id: 8,
      itemNumber: '7',
      item: 'أعمال رش مادة بـ MCO على طبقة الأساس',
      stationFrom: '236+240',
      stationTo: '236+700',
      length: '460.00',
      area: '4,195.20',
      notes: '—',
      noteHighlight: false
    },
    {
      id: 9,
      itemNumber: '8',
      item: 'أعمال الطريق الخدمي',
      stationFrom: '231+350',
      stationTo: '250+000',
      length: '18,650.00',
      area: '',
      notes: 'جاري العمل',
      noteHighlight: true
    }
  ]
};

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
