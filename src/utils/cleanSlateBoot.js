import {
  OFFICIAL_BASELINE_ROAD_DAILY_REPORT,
  RESTORED_APPROVED_FUEL_REPORT,
  RESTORED_APPROVED_TARGETED_WORKS_REPORT
} from '../data/mockData.js';

/**
 * Clean-Slate & Role-Only Identity Boot Utility
 * Runs once on client startup to clear pre-seeded baseline data and replace
 * legacy personal engineer names with role-only titles in cached storage.
 */

const ROLE_NAME_BY_USERNAME = {
  admin: 'حساب التطوير',
  dev: 'حساب التطوير',
  project_manager: 'مدير المشروع',
  alansari: 'مدير المشروع',
  manager: 'مدير المشروع',
  abrikaw: 'رئيس جهاز الإشراف',
  admin_sectors: 'رئيس جهاز الإشراف',
  sectors: 'رئيس جهاز الإشراف',
  saleh_quality: 'مسؤول الجودة',
  quality: 'مسؤول الجودة',
  salah_alarabi: 'مهندس مشرف (المرحلة الأولى)',
  sector_a: 'مهندس مشرف (المرحلة الأولى)',
  issa_altahir: 'مهندس مشرف (المرحلة الثانية)',
  sector_b: 'مهندس مشرف (المرحلة الثانية)'
};

const PERSONAL_NAME_TOKENS = [
  'الأنصاري',
  'الانصاري',
  'عبدالرحمن الأنصاري',
  'ابريكاو',
  'بريكاو',
  'عبدالسلام ابريكاو',
  'صالح حماد',
  'صلاح العربي',
  'عيسى الطاهر',
  'مروان',
  'الهوني'
];

export function resolveRoleOnlyName(user) {
  if (!user || typeof user !== 'object') return user;
  const uname = String(user.username || '').toLowerCase().trim();
  const mapped = ROLE_NAME_BY_USERNAME[uname];
  const currentName = String(user.name || '');
  const hasPersonalName = PERSONAL_NAME_TOKENS.some(t => currentName.includes(t));

  if (mapped && (hasPersonalName || !currentName || currentName === 'م. حساب التطوير')) {
    return {
      ...user,
      name: mapped
    };
  }
  return user;
}

const LEGACY_SEED_REPORT_IDS = new Set([
  'two-phase-certified-2026-10-24',
  '082024_29.10.2026',
  'exec-2026-10-29',
  '093436_29.10.2026'
]);

export function runCleanSlateBootMigration() {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    // 1. Always keep logged user's cached display name role-only
    const rawUser = localStorage.getItem('portal_logged_user');
    if (rawUser) {
      try {
        const parsedUser = JSON.parse(rawUser);
        const normalized = resolveRoleOnlyName(parsedUser);
        if (normalized && normalized.name !== parsedUser?.name) {
          localStorage.setItem('portal_logged_user', JSON.stringify(normalized));
        }
      } catch (_) {}
    }

    // 2. Clean legacy default signature names from localStorage
    const sigKeys = ['system_default_sector_director', 'system_default_owner_representative'];
    sigKeys.forEach(k => {
      const val = localStorage.getItem(k);
      if (val && PERSONAL_NAME_TOKENS.some(t => val.includes(t))) {
        localStorage.removeItem(k);
      }
    });

    // 3. One-time purge of legacy pre-seeded baseline data (excluding Road Daily Works)
    if (localStorage.getItem('portal_clean_slate_v3') !== 'done') {

    try {
      const rawTp = localStorage.getItem('two_phase_report_data');
      if (rawTp) {
        const tp = JSON.parse(rawTp);
        if (
          LEGACY_SEED_REPORT_IDS.has(String(tp?.id)) ||
          LEGACY_SEED_REPORT_IDS.has(String(tp?.reportNumber)) ||
          tp?.dateFormatted === '2026-10-29'
        ) {
          localStorage.removeItem('two_phase_report_data');
        }
      }
    } catch (_) {}

    try {
      const rawExec = localStorage.getItem('executive_progress_data');
      if (rawExec) {
        const ex = JSON.parse(rawExec);
        if (
          LEGACY_SEED_REPORT_IDS.has(String(ex?.id)) ||
          LEGACY_SEED_REPORT_IDS.has(String(ex?.reportNumber)) ||
          ex?.reportDate === '2026-10-29' ||
          Number(ex?.contractValue) === 897665675.03
        ) {
          localStorage.removeItem('executive_progress_data');
        }
      }
    } catch (_) {}

    try {
      const rawLocalReps = localStorage.getItem('local_reports');
      if (rawLocalReps) {
        const arr = JSON.parse(rawLocalReps);
        if (Array.isArray(arr)) {
          const cleaned = arr.filter(
            r =>
              r &&
              !LEGACY_SEED_REPORT_IDS.has(String(r.id || '')) &&
              !LEGACY_SEED_REPORT_IDS.has(String(r.reportNumber || ''))
          );
          localStorage.setItem('local_reports', JSON.stringify(cleaned));
        }
      }
    } catch (_) {}

    try {
      const rawEq = localStorage.getItem('system_equipment_list');
      if (rawEq) {
        const eqArr = JSON.parse(rawEq);
        if (
          Array.isArray(eqArr) &&
          eqArr.some(it => String(it?.name || '').includes('ماكينة إعادة التدوير') && Number(it?.count) === 3)
        ) {
          localStorage.removeItem('system_equipment_list');
        }
      }
    } catch (_) {}

    try {
      const rawTasks = localStorage.getItem('system_supervisory_tasks');
      if (rawTasks) {
        const tArr = JSON.parse(rawTasks);
        if (Array.isArray(tArr) && tArr.some(t => String(t?.id || '').startsWith('task-'))) {
          localStorage.removeItem('system_supervisory_tasks');
        }
      }
    } catch (_) {}

    localStorage.setItem('portal_clean_slate_v3', 'done');
    }

    // 4. Restore Daily Road Works data (تقرير أعمال الطريق اليومي) once
    if (localStorage.getItem('portal_restore_road_daily_v1') !== 'done') {
      try {
        const deletedIds = JSON.parse(localStorage.getItem('deleted_report_ids') || '[]').map(String);
        const isDeleted = deletedIds.includes('road-daily-2026-10-24') || deletedIds.includes('ROAD-REP-24.10.2026');
        if (!isDeleted) {
          let existingRoad = null;
          try {
            const rawRoad = localStorage.getItem('road_daily_report_data');
            if (rawRoad) existingRoad = JSON.parse(rawRoad);
          } catch (_) {}

          const hasValidRoad = existingRoad &&
            Array.isArray(existingRoad.items) &&
            existingRoad.items.length > 0 &&
            String(existingRoad.items[0]?.item || '').trim() !== '';

          if (!hasValidRoad) {
            localStorage.setItem('road_daily_report_data', JSON.stringify(OFFICIAL_BASELINE_ROAD_DAILY_REPORT));
          }

          let localReps = [];
          try {
            localReps = JSON.parse(localStorage.getItem('local_reports') || '[]');
            if (!Array.isArray(localReps)) localReps = [];
          } catch (_) {
            localReps = [];
          }

          const hasInArchive = localReps.some(
            r => r && (String(r.id) === 'road-daily-2026-10-24' || String(r.reportNumber) === 'ROAD-REP-24.10.2026')
          );
          if (!hasInArchive) {
            localReps.unshift(OFFICIAL_BASELINE_ROAD_DAILY_REPORT);
            localStorage.setItem('local_reports', JSON.stringify(localReps));
          }
        }
      } catch (_) {}
      localStorage.setItem('portal_restore_road_daily_v1', 'done');
    }

    // 5. Restore Targeted Works & Fuel Daily Reports once
    if (localStorage.getItem('portal_restore_targeted_fuel_v1') !== 'done') {
      try {
        const deletedIds = JSON.parse(localStorage.getItem('deleted_report_ids') || '[]').map(String);

        let localReps = [];
        try {
          localReps = JSON.parse(localStorage.getItem('local_reports') || '[]');
          if (!Array.isArray(localReps)) localReps = [];
        } catch (_) {
          localReps = [];
        }

        // Targeted Works (25/10/2026)
        const isTargetDeleted = deletedIds.includes('target-rep-25-10-2026') || deletedIds.includes('TARGET-25.10.2026');
        if (!isTargetDeleted) {
          const hasTargetInArchive = localReps.some(
            r => r && (String(r.id) === 'target-rep-25-10-2026' || String(r.reportNumber) === 'TARGET-25.10.2026')
          );
          if (!hasTargetInArchive) {
            localReps.unshift(RESTORED_APPROVED_TARGETED_WORKS_REPORT);
          }
        }

        // Fuel Daily Report (24/10/2026)
        const isFuelDeleted = deletedIds.includes('fuel-daily-2026-10-24') || deletedIds.includes('FUEL-094834_24.10.2026');
        if (!isFuelDeleted) {
          let existingFuel = null;
          try {
            const rawFuel = localStorage.getItem('fuel_daily_report_data');
            if (rawFuel) existingFuel = JSON.parse(rawFuel);
          } catch (_) {}

          const hasValidFuel = existingFuel &&
            Array.isArray(existingFuel.fuelItems) &&
            existingFuel.fuelItems.length > 0 &&
            (Number(existingFuel.totalDispatchedLiters) > 0 || Number(existingFuel.totalRemainingLiters) > 0);

          if (!hasValidFuel) {
            localStorage.setItem('fuel_daily_report_data', JSON.stringify(RESTORED_APPROVED_FUEL_REPORT));
          }

          const hasFuelInArchive = localReps.some(
            r => r && (String(r.id) === 'fuel-daily-2026-10-24' || String(r.reportNumber) === 'FUEL-094834_24.10.2026')
          );
          if (!hasFuelInArchive) {
            localReps.unshift(RESTORED_APPROVED_FUEL_REPORT);
          }
        }

        localStorage.setItem('local_reports', JSON.stringify(localReps));
      } catch (_) {}
      localStorage.setItem('portal_restore_targeted_fuel_v1', 'done');
    }
  } catch (e) {
    console.warn('Clean slate boot notice:', e);
  }
}
