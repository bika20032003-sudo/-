/**
 * Supervision Team & Correspondence Resolver
 * (نظام إدارة مراسلي جهاز الإشراف والمتابعة وتوحيد أسماء المستخدمين والأسماء المستعارة)
 */

import { getSystemUsers } from '../components/LoginPage.jsx';

// Official Base Supervision Hierarchy (Roles Only)
export const BASE_SUPERVISORS = [
  {
    username: 'project_manager',
    name: 'مدير المشروع',
    role: 'مدير المشروع',
    title: 'مدير المشروع (جهاز الإشراف)',
    badge: 'إشراف عام',
    sector: 'all',
    avatar: ''
  },
  {
    username: 'abrikaw',
    name: 'رئيس جهاز الإشراف',
    role: 'رئيس جهاز الإشراف',
    title: 'رئيس جهاز الإشراف والمتابعة',
    badge: 'رئاسة الجهاز',
    sector: 'all',
    avatar: ''
  },
  {
    username: 'saleh_quality',
    name: 'مسؤول الجودة',
    role: 'مسؤول الجودة',
    title: 'مسؤول ضبط ومراقبة الجودة الفنية',
    badge: 'ضبط الجودة',
    sector: 'all',
    avatar: ''
  },
  {
    username: 'salah_alarabi',
    name: 'مهندس مشرف (المرحلة الأولى)',
    role: 'مهندس مشرف (المرحلة الأولى)',
    title: 'مهندس مشرف - المرحلة الأولى',
    badge: 'المرحلة الأولى',
    sector: 'المرحلة الأولى',
    avatar: ''
  },
  {
    username: 'issa_altahir',
    name: 'مهندس مشرف (المرحلة الثانية)',
    role: 'مهندس مشرف (المرحلة الثانية)',
    title: 'مهندس مشرف - المرحلة الثانية',
    badge: 'المرحلة الثانية',
    sector: 'المرحلة الثانية',
    avatar: ''
  },
  {
    username: 'admin',
    name: 'حساب التطوير',
    role: 'حساب التطوير',
    title: 'حساب التطوير والإشراف البرمجي الكامل',
    badge: 'إشراف برمجي',
    sector: 'all',
    avatar: ''
  }
];

// Unified Aliases Map
export const CANONICAL_ALIASES = {
  // Admin / Dev
  'admin': 'admin',
  'dev': 'admin',
  'developer': 'admin',
  'development': 'admin',
  'تطوير': 'admin',
  'حساب التطوير': 'admin',

  // Project Manager
  'project_manager': 'project_manager',
  'manager': 'project_manager',
  'مدير المشروع': 'project_manager',

  // Supervision Agency Head
  'abrikaw': 'abrikaw',
  'admin_sectors': 'abrikaw',
  'sectors': 'abrikaw',
  'رئيس جهاز الإشراف': 'abrikaw',

  // Quality Control
  'saleh_quality': 'saleh_quality',
  'quality': 'saleh_quality',
  'مسؤول الجودة': 'saleh_quality',

  // Phase 1 Supervisor
  'salah_alarabi': 'salah_alarabi',
  'sector_a': 'salah_alarabi',
  'مهندس مشرف (المرحلة الأولى)': 'salah_alarabi',

  // Phase 2 Supervisor
  'issa_altahir': 'issa_altahir',
  'sector_b': 'issa_altahir',
  'مهندس مشرف (المرحلة الثانية)': 'issa_altahir',

  // Broadcast
  'all': 'all',
  'الكل': 'all',
  'كافة أعضاء جهاز الإشراف': 'all',
  'تعميم': 'all'
};

/**
 * Returns canonical username for any alias or username variant
 */
export function canonicalizeUsername(username) {
  if (!username) return '';
  const trimmed = String(username).toLowerCase().trim();
  return CANONICAL_ALIASES[trimmed] || trimmed;
}

/**
 * Checks if two usernames/aliases refer to the same person
 */
export function isSameSupervisor(u1, u2) {
  if (!u1 || !u2) return false;
  return canonicalizeUsername(u1) === canonicalizeUsername(u2);
}

/**
 * Checks if a message is addressed to the given user or broadcast
 */
export function isMessageForUser(message, targetUsername) {
  if (!message || !targetUsername) return false;
  const to = canonicalizeUsername(message.toUsername);
  const target = canonicalizeUsername(targetUsername);
  return to === 'all' || to === target;
}

/**
 * Checks if a message was sent by the given user
 */
export function isMessageFromUser(message, targetUsername) {
  if (!message || !targetUsername) return false;
  const from = canonicalizeUsername(message.fromUsername);
  const target = canonicalizeUsername(targetUsername);
  return from === target;
}

/**
 * Get all supervision team members (base official team + any custom users added via UsersView)
 */
export function getAllSupervisors() {
  const map = new Map();

  // 1. Add base supervisors
  BASE_SUPERVISORS.forEach(sup => {
    map.set(sup.username, { ...sup });
  });

  // 2. Merge with dynamic system users from LoginPage / localStorage
  try {
    const sysUsers = typeof getSystemUsers === 'function' ? getSystemUsers() : [];
    if (Array.isArray(sysUsers)) {
      sysUsers.forEach(u => {
        if (!u || !u.username) return;
        const cUser = canonicalizeUsername(u.username);
        if (map.has(cUser)) {
          // Enhance existing entry with name/role/avatar if present
          const existing = map.get(cUser);
          map.set(cUser, {
            ...existing,
            name: u.name || existing.name,
            role: u.role || existing.role,
            avatar: u.avatar || existing.avatar
          });
        } else {
          // Dynamic custom user
          map.set(cUser, {
            username: u.username,
            name: u.name || u.username,
            role: u.role || u.title || 'عضو جهاز الإشراف',
            title: u.title || u.role || 'عضو جهاز الإشراف',
            badge: u.sector === 'المرحلة الأولى' ? 'المرحلة الأولى' : u.sector === 'المرحلة الثانية' ? 'المرحلة الثانية' : 'إشراف',
            sector: u.sector || 'all',
            avatar: u.avatar || ''
          });
        }
      });
    }
  } catch (err) {
    console.warn('Could not load dynamic users for supervision team:', err);
  }

  return Array.from(map.values());
}

/**
 * Get recipients list for compose dropdown, excluding the current sender
 */
export function getSelectableRecipients(currentUsername) {
  const currentCanon = canonicalizeUsername(currentUsername);
  const all = getAllSupervisors();
  return all.filter(u => canonicalizeUsername(u.username) !== currentCanon);
}

/**
 * Get supervisor display object by username or alias
 */
export function getSupervisorInfo(username) {
  const canon = canonicalizeUsername(username);
  const all = getAllSupervisors();
  return all.find(u => canonicalizeUsername(u.username) === canon) || {
    username: canon,
    name: username,
    role: 'جهاز الإشراف'
  };
}

