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

export const RESTORED_APPROVED_FUEL_REPORT = {
  id: 'fuel-daily-2026-10-24',
  title: 'تقرير كميات الوقود اليومية',
  reportTitle: 'تقرير كميات الوقود اليومية',
  reportType: 'تقرير كميات الوقود اليومية',
  reportCategory: 'fuel',
  isFuelReport: true,
  reportNumber: 'FUEL-094834_24.10.2026',
  date: '2026-10-24T00:00:00.000Z',
  reportDate: '2026-10-24',
  dayName: 'السبت',
  formattedSlashDate: '24/10/2026',
  dateFormatted: '24/10/2026',
  sector: 'المسار العام للطريق',
  fuelOfficer: 'مسؤول الوقود والمحروقات بالموقع',
  headOfSupervision: 'رئيس جهاز الإشراف',
  totalDispatchedLiters: 22738,
  totalReceivedLiters: 14631,
  totalRemainingLiters: 210697,
  fuelAmount: 22738,
  status: 'approved',
  approvedBy: 'رئيس جهاز الإشراف',
  uploadedBy: 'مسؤول الوقود والمحروقات بالموقع',
  engineer: 'مسؤول الوقود والمحروقات بالموقع',
  sectorDirector: 'رئيس جهاز الإشراف',
  notes: 'تقرير كميات الوقود اليومية المعتمد - إجمالي المنصرف: 22,738.00 لتر - الوارد: 14,631.00 لتر - المتبقي: 210,697.00 لتر',
  createdAt: '2026-10-24T10:00:00.000Z',
  fuelItems: [
    {
      id: 1,
      index: 1,
      seq: '1',
      location: '107',
      dispatchedLiters: '570.00',
      receivedLiters: '0.00',
      remainingLiters: '49,829.00',
      notes: ''
    },
    {
      id: 2,
      index: 2,
      seq: '2',
      location: '240',
      dispatchedLiters: '17,530.00',
      receivedLiters: '14,631.00',
      remainingLiters: '141,795.00',
      notes: ''
    },
    {
      id: 3,
      index: 3,
      seq: '3',
      location: 'الكسارات',
      dispatchedLiters: '4,638.00',
      receivedLiters: '0.00',
      remainingLiters: '19,073.00',
      notes: ''
    }
  ]
};

export const RESTORED_TARGETED_WORKS_SECTIONS = [
  {
    id: 'fdr',
    title: 'أعمال تشغيل FDR',
    startTimeNote: 'بدء أعمال الفرم الساعه 05:00 صباحاً',
    workItems: [
      { id: 1, item: 'أعمال فرم بدون أسمنت', stationFrom: '242+500', stationTo: '243+500', length: '1000.00', notes: '—' },
      { id: 2, item: 'أعمال فرم بالأسمنت', stationFrom: '242+500', stationTo: '243+000', length: '500.00', notes: '—' }
    ],
    equipmentTitle: 'المعدات والإعداد المطلوبه لفرم FDR',
    equipmentItems: [
      { id: 1, name: 'ماكينه FDR', count: '3', notes: '—' },
      { id: 2, name: 'جريدار', count: '2', notes: '—' },
      { id: 3, name: 'هراس حافر غنم', count: '3', notes: '—' },
      { id: 4, name: 'هراس تربه', count: '3', notes: '—' },
      { id: 5, name: 'تانك مياه', count: '7', notes: 'معالجه + فرم بدون اسمنت + فرم بالاسمنت' },
      { id: 6, name: 'لودر', count: '1', notes: '—' },
      { id: 7, name: 'قلابات', count: '1', notes: '—' },
      { id: 8, name: 'مانيتو', count: '1', notes: 'معالجه' },
      { id: 9, name: 'جرار زراعي', count: '1', notes: '—' },
      { id: 10, name: 'عدد 2 طاقم مساحة', count: '6', notes: '—' },
      { id: 11, name: 'طاقم عمال للتفتيح والتشوين', count: '23', notes: '—' }
    ]
  },
  {
    id: 'base_course',
    title: 'أعمال طبقة الأساس',
    startTimeNote: 'بدء أعمال طبقة الأساس الساعه 06:00 صباحاً',
    workItems: [
      { id: 1, item: 'تسليم طبقة الأساس', stationFrom: '236+700', stationTo: '237+500', length: '800.00', notes: '—' },
      { id: 2, item: 'تشغيل طبقة الأساس', stationFrom: '237+500', stationTo: '237+900', length: '400.00', notes: '—' },
      { id: 3, item: 'أعمال رش بـ MCO على الأساس', stationFrom: '236+700', stationTo: '237+500', length: '800.00', notes: '—' },
      { id: 4, item: 'أعمال الطريق الخدمي', stationFrom: '231+350', stationTo: '250+000', length: '18650.00', notes: '—' }
    ],
    equipmentTitle: 'المعدات والإعداد المطلوبه لطبقة الأساس والطريق الخدمي',
    equipmentItems: [
      { id: 1, name: 'جريدار', count: '5', notes: '—' },
      { id: 2, name: 'هراس تربه', count: '6', notes: 'عدد 2 هراس ورديه ليل' },
      { id: 3, name: 'تانك مياه', count: '6', notes: 'طريق الخدمه + مشون السن كم 224/ كم 228' },
      { id: 4, name: 'لودر', count: '2', notes: 'عدد 1 لودر يعمل 24 ساعه' },
      { id: 5, name: 'قلابات', count: '4', notes: '—' },
      { id: 6, name: 'عدد 5 طاقم مساحة', count: '10', notes: '—' },
      { id: 7, name: 'مانيتو', count: '1', notes: '—' }
    ]
  },
  {
    id: 'asphalt',
    title: 'أعمال طبقة الاسفلت 6 سم محسن',
    startTimeNote: 'بدء عمل خلاطة الاسفلت الساعه 06:00 صباحاً',
    workItems: [
      { id: 1, item: 'طبقة الاسفلت المحسن 6 سم', stationFrom: '234+420', stationTo: '235+520', length: '1100.00', notes: '—' }
    ],
    equipmentTitle: 'المعدات والإعداد المطلوبه لإسفلت',
    equipmentItems: [
      { id: 1, name: 'خلاط اسفلت', count: '1', notes: '—' },
      { id: 2, name: 'فنشر اسفلت', count: '2', notes: '—' },
      { id: 3, name: 'رولة اسفلت حديد', count: '2', notes: '—' },
      { id: 4, name: 'رولة اسفلت كاوتش', count: '2', notes: '—' },
      { id: 5, name: 'رولة اسفلت صغيرة', count: '1', notes: '—' },
      { id: 6, name: 'بوب كات', count: '1', notes: '—' },
      { id: 7, name: 'تانك مياه', count: '1', notes: '—' },
      { id: 8, name: 'كمبروسر', count: '1', notes: '—' },
      { id: 9, name: 'لودر', count: '1', notes: '—' },
      { id: 10, name: 'شاحنات', count: '11', notes: '—' },
      { id: 11, name: 'مهندس تنفيذ', count: '1', notes: '—' },
      { id: 12, name: 'مشرف تنفيذ', count: '2', notes: '—' },
      { id: 13, name: 'طاقم عمال كراك وشواك', count: '10', notes: '—' }
    ]
  }
];

export const RESTORED_APPROVED_TARGETED_WORKS_REPORT = {
  id: 'target-rep-25-10-2026',
  reportNumber: 'TARGET-25.10.2026',
  title: 'بيان أعمال يوم الأحد 25 - 10 - 2026',
  reportType: 'تقرير الأعمال المستهدفة',
  reportCategory: 'targeted',
  isTargetedWorksReport: true,
  date: '2026-10-25T00:00:00.000Z',
  dateFormatted: '25 - 10 - 2026',
  dayName: 'الأحد',
  sector: 'المسار العام للطريق',
  projectName: 'إدارة أعمال الطريق',
  companyName: 'إدارة أعمال الطريق',
  sectorDirector: 'مهندس مشرف (المرحلة الأولى)',
  ownerRepresentative: 'مدير المشروع',
  uploadedBy: 'مهندس مشرف (المرحلة الأولى)',
  approvedBy: 'مدير المشروع',
  status: 'approved',
  targetedSections: RESTORED_TARGETED_WORKS_SECTIONS,
  totalTargetEquipment: 121,
  notes: 'بيان استهداف الأعمال اليومية والمعدات المطلوبة بموقع العمل'
};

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
