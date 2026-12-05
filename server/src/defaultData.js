export const defaultUsers = [
  { id: 1, name: 'حساب التطوير', username: 'admin', email: 'dev@portal.local', phone: '', role: 'حساب التطوير', title: 'حساب التطوير والإشراف البرمجي الكامل', sector: 'all', createdAt: new Date(), updatedAt: new Date() },
  { id: 2, name: 'رئيس جهاز الإشراف', username: 'abrikaw', email: 'abrikaw@portal.local', phone: '', role: 'رئيس جهاز الإشراف', title: 'رئيس جهاز الإشراف والمتابعة', sector: 'all', createdAt: new Date(), updatedAt: new Date() },
  { id: 3, name: 'مسؤول الجودة', username: 'saleh_quality', email: 'quality@portal.local', phone: '', role: 'مسؤول الجودة', title: 'مسؤول ضبط ومراقبة الجودة الفنية', sector: 'all', createdAt: new Date(), updatedAt: new Date() },
  { id: 4, name: 'مهندس مشرف (المرحلة الأولى)', username: 'salah_alarabi', email: 'phase1@portal.local', phone: '', role: 'مهندس مشرف (المرحلة الأولى)', title: 'مهندس مشرف - المرحلة الأولى', sector: 'المرحلة الأولى', createdAt: new Date(), updatedAt: new Date() },
  { id: 5, name: 'مهندس مشرف (المرحلة الثانية)', username: 'issa_altahir', email: 'phase2@portal.local', phone: '', role: 'مهندس مشرف (المرحلة الثانية)', title: 'مهندس مشرف - المرحلة الثانية', sector: 'المرحلة الثانية', createdAt: new Date(), updatedAt: new Date() },
  { id: 6, name: 'مدير المشروع', username: 'project_manager', email: 'pm@portal.local', phone: '', role: 'مدير المشروع', title: 'مدير المشروع (جهاز الإشراف)', sector: 'all', createdAt: new Date(), updatedAt: new Date() }
];

export const defaultRoadProgress = [
  // Phase 1
  { id: 1, sector: 'المرحلة الأولى', itemName: 'طبقة إعادة التدوير (FDR)', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 2, sector: 'المرحلة الأولى', itemName: 'رش طبقة التشريب (MCO)', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 3, sector: 'المرحلة الأولى', itemName: 'طبقة الاسفلت المحسن', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 4, sector: 'المرحلة الأولى', itemName: 'فرمة اولي بدون اسمنت(FDR)', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 5, sector: 'المرحلة الأولى', itemName: 'طبقة أساس حبيبي', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 6, sector: 'المرحلة الأولى', itemName: 'الطريق الخدمي', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  // Phase 2
  { id: 7, sector: 'المرحلة الثانية', itemName: 'طبقة إعادة التدوير (FDR)', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 8, sector: 'المرحلة الثانية', itemName: 'رش طبقة التشريب (MCO)', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 9, sector: 'المرحلة الثانية', itemName: 'طبقة الاسفلت المحسن', category: 'بنود أساسية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 10, sector: 'المرحلة الثانية', itemName: 'فرمة اولي بدون اسمنت(FDR)', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 11, sector: 'المرحلة الثانية', itemName: 'طبقة أساس حبيبي', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' },
  { id: 12, sector: 'المرحلة الثانية', itemName: 'الطريق الخدمي', category: 'بنود إضافية', todayMeters: 0, previousMeters: 0, totalMeters: 0, dailyTarget: 0, varianceMeters: 0, readyLength: 0, notes: '' }
];

export const defaultEquipment = [];
export const defaultCrushers = [];
export const defaultFuelDispatches = [];
export const defaultSharshoor = [];
export const defaultAlerts = [];
