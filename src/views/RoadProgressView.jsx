import React, { useState, useEffect, useMemo } from 'react';
import { Milestone, RefreshCw, FileSpreadsheet, MapPin, Edit3, Check, X, Layers, FileText, Printer, Calendar, Trash2, Eye } from 'lucide-react';
import * as XLSX from 'xlsx';
import { fastFetch, clearApiCache } from '../utils/apiCache.js';
import { OfficialPrintModal } from '../components/OfficialPrintModal';
import { RoadDailyReportForm } from '../components/RoadDailyReportForm';
import { TwoPhaseDailyReportForm } from '../components/TwoPhaseDailyReportForm';
import { StationQuantitiesModal } from '../components/StationQuantitiesModal';
import { Calculator } from 'lucide-react';
import { canAccessTwoPhaseReport, isGuestUser } from '../utils/permissionUtils';
import { CheckCircle2 } from 'lucide-react';
import { generateRoadProgressItems, getCertifiedBaselineTwoPhaseReport } from '../utils/twoPhaseSync.js';

export const RoadProgressView = ({ currentUser, onNavigateTab }) => {
    const [activeViewMode, setActiveViewMode] = useState('matrix'); // 'matrix' | 'form'
    const [projectData, setProjectData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [progressReports, setProgressReports] = useState([]);
    const [selectedReportForPrint, setSelectedReportForPrint] = useState(null);
    const [showStationModal, setShowStationModal] = useState(false);
    const [activePhase, setActivePhase] = useState('all'); // 'all' | 'phase1' | 'phase2'
    // Quick Edit State
    const [editingId, setEditingId] = useState(null);
    const [editMeters, setEditMeters] = useState(0);
    const [editNotes, setEditNotes] = useState('');

    const fetchProgressReports = async () => {
        try {
            let deletedIds = [];
            try {
              deletedIds = JSON.parse(localStorage.getItem('deleted_report_ids') || '[]').map(String);
            } catch (_) {}

            let remoteReports = [];
            try {
              const data = await fastFetch('/api/reports');
              remoteReports = data?.reports || (Array.isArray(data) ? data : []);
            } catch (err) {}

            let localReports = [];
            try {
              localReports = JSON.parse(localStorage.getItem('local_reports') || '[]');
              const roadRaw = localStorage.getItem('road_daily_report_data');
              if (roadRaw) {
                const parsedRoad = JSON.parse(roadRaw);
                if (parsedRoad && (parsedRoad.items || parsedRoad.reportNumber)) {
                  localReports.push(parsedRoad);
                }
              }
              const tpRaw = localStorage.getItem('two_phase_report_data');
              if (tpRaw) {
                const parsedTp = JSON.parse(tpRaw);
                if (parsedTp && (parsedTp.phase1Items || parsedTp.reportNumber)) {
                  localReports.push(parsedTp);
                }
              }
            } catch (e) {}

            const all = [...remoteReports, ...localReports];
            const uniqueMap = new Map();
            all.forEach(r => {
              if (r && (r.id || r.reportNumber)) {
                const rId = String(r.id || '');
                const rNum = String(r.reportNumber || '');
                if (deletedIds.includes(rId) || (rNum && deletedIds.includes(rNum))) {
                  return;
                }
                const key = rNum || rId;
                if (!uniqueMap.has(key)) {
                  uniqueMap.set(key, r);
                }
              }
            });
            const uniqueList = Array.from(uniqueMap.values());

            const filtered = uniqueList.filter(r => 
                r.isTwoPhaseProgressReport || 
                r.isRoadProgressReport ||
                r.reportCategory === 'road' ||
                r.reportCategory === 'two_phase' ||
                r.reportType === 'تقرير إنجاز المرحلتين' ||
                r.reportType === 'تقرير أعمال الطريق اليومي' ||
                r.reportType === 'تقرير أعمال الطريق اليومية' ||
                r.reportType === 'تقرير أعمال يومي' ||
                (r.title && (r.title.includes('بيان أعمال') || r.title.includes('المرحلتين') || r.title.includes('طريق')))
            );
            filtered.sort((a, b) => new Date(b.date || b.createdAt || 0) - new Date(a.date || a.createdAt || 0));
            setProgressReports(filtered);
        } catch (e) {
            console.error('Error fetching progress reports in RoadProgressView', e);
            setProgressReports([]);
        }
    };

    const fetchRoadProgress = async () => {
        try {
            const data = await fastFetch('/api/road-progress');
            if (data && (data.success || data.items || data.data || data.roadProgress)) {
                const itemsList = (Array.isArray(data.items) && data.items.length > 0)
                    ? data.items
                    : ((Array.isArray(data.data) && data.data.length > 0)
                        ? data.data
                        : ((Array.isArray(data.roadProgress) && data.roadProgress.length > 0)
                            ? data.roadProgress
                            : generateRoadProgressItems()));
                setProjectData({ ...data, success: true, items: itemsList });
            } else {
                setProjectData({ success: true, items: generateRoadProgressItems() });
            }
        }
        catch (e) {
            console.error('Error fetching road progress', e);
            setProjectData({ success: true, items: generateRoadProgressItems() });
        }
        finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchRoadProgress();
        fetchProgressReports();

        const handleRealtimeUpdate = () => {
          fetchRoadProgress();
          fetchProgressReports();
        };

        window.addEventListener('report-saved', handleRealtimeUpdate);
        window.addEventListener('road-progress-updated', handleRealtimeUpdate);
        window.addEventListener('storage', handleRealtimeUpdate);
        const autoInterval = setInterval(handleRealtimeUpdate, 8000);
        return () => {
          window.removeEventListener('report-saved', handleRealtimeUpdate);
          window.removeEventListener('road-progress-updated', handleRealtimeUpdate);
        };
    }, []);

    const handleSaveEdit = async (id) => {
        try {
            const data = await fastFetch('/api/road-progress/update-daily', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id,
                    todayMeters: editMeters,
                    notes: editNotes
                })
            });
            if (data && data.success) {
                setEditingId(null);
                clearApiCache();
                fetchRoadProgress();
            }
        }
        catch (e) {
            alert('خطأ أثناء حفظ التحديث');
        }
    };

    const handleExportExcel = () => {
        if (!projectData?.items)
            return;
        const exportData = projectData.items.map((item, idx) => ({
            'م': idx + 1,
            'المرحلة / القطاع': item.sector || (idx < 6 ? 'المرحلة الأولى' : 'المرحلة الثانية'),
            'التصنيف': item.category,
            'الوصف / البند': item.itemName,
            'أعمال اليوم (م.ط)': item.todayMeters,
            'الأعمال السابقة (م.ط)': item.previousMeters,
            'الإجمالي (م.ط)': item.totalMeters,
            'المستهدف اليومي': item.dailyTarget,
            'الزيادة / النقصان': item.varianceMeters,
            'الجاهز للعمل بالبند (م.ط)': item.readyLength,
            'ملاحظات': item.notes || '—'
        }));
        const ws = XLSX.utils.json_to_sheet(exportData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'نسبة الإنجاز اليومية');
        XLSX.writeFile(wb, `نسبة_انجاز_ادارة_اعمال_الطريق_${new Date().toISOString().split('T')[0]}.xlsx`);
    };

    // Robust fallback to guarantee executive progress items are always displayed for BOTH phases
    const allItems = useMemo(() => {
        let items = [];
        if (projectData?.items && Array.isArray(projectData.items) && projectData.items.length > 0) {
            items = projectData.items;
        } else if (projectData?.data && Array.isArray(projectData.data) && projectData.data.length > 0) {
            items = projectData.data;
        } else if (projectData?.roadProgress && Array.isArray(projectData.roadProgress) && projectData.roadProgress.length > 0) {
            items = projectData.roadProgress;
        }

        const defaults = generateRoadProgressItems();
        if (!items || items.length === 0) {
            return defaults;
        }

        // Guarantee Phase 2 items are present even if backend had an older or partial dataset
        const hasPhase2 = items.some(it => {
            const sec = String(it?.sector || '');
            return sec.includes('الثانية') || sec.includes('B') || sec.includes('2') || Number(it?.id) > 6;
        });

        if (!hasPhase2 || items.length < 12) {
            const phase2Defaults = defaults.filter(d => (d.sector || '').includes('الثانية') || Number(d.id) > 6);
            return [...items, ...phase2Defaults];
        }

        return items;
    }, [projectData]);

    // Filter items based on activePhase tab
    const filteredItems = useMemo(() => {
        return allItems.filter((item, idx) => {
            const sec = String(item.sector || (idx < 6 ? 'المرحلة الأولى' : 'المرحلة الثانية'));
            const itemId = Number(item.id) || (idx + 1);
            if (activePhase === 'phase1') {
                return sec.includes('الأولى') || sec.includes('A') || sec.includes('1') || itemId <= 6;
            }
            if (activePhase === 'phase2') {
                return sec.includes('الثانية') || sec.includes('B') || sec.includes('2') || itemId > 6;
            }
            return true;
        });
    }, [allItems, activePhase]);

    // Dynamic layer calculations based on selected Phase or Total (starts at 0 until reports are added)
    const getLayerStats = (layerName) => {
        const matching = filteredItems.filter(i => (i.itemName || '').includes(layerName));
        if (matching.length === 0) return { meters: 0, percentage: 0 };
        const meters = matching.reduce((acc, curr) => acc + (Number(curr.totalMeters) || 0), 0);
        const maxMeters = filteredItems.reduce((acc, curr) => Math.max(acc, Number(curr.totalMeters) || 0), 0);
        const percentage = maxMeters > 0 ? Math.min(100, parseFloat(((meters / maxMeters) * 100).toFixed(1))) : 0;
        return { meters, percentage };
    };

    const fdrStats = getLayerStats('إعادة التدوير');
    const aggStats = getLayerStats('أساس حبيبي');
    const mcoStats = getLayerStats('التشريب');
    const asphStats = getLayerStats('الاسفلت');

    // Cumulative totals for table summary row
    const totalToday = filteredItems.reduce((acc, item) => acc + (parseFloat(item.todayMeters) || 0), 0);
    const totalPrevious = filteredItems.reduce((acc, item) => acc + (parseFloat(item.previousMeters) || 0), 0);
    const totalCumulative = filteredItems.reduce((acc, item) => acc + (parseFloat(item.totalMeters) || 0), 0);
    const totalTarget = filteredItems.reduce((acc, item) => acc + (parseFloat(item.dailyTarget) || 0), 0);
    const totalVariance = totalToday - totalTarget;
    const totalReady = filteredItems.reduce((acc, item) => acc + (parseFloat(item.readyLength) || 0), 0);

    return (
    <div className="view-content" style={{ maxWidth: '1400px', margin: '0 auto' }}>
      {/* Top Project Badge & Header */}
      <div style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '14px',
            padding: '1.25rem 1.5rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
        }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Milestone size={24}/>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                إدارة أعمال الطريق — متابعة نسب الإنجاز
              </h2>
              <span className="stock-pill" style={{ fontSize: '0.78rem', background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' }}>
                المتابعة الميدانية للمرحلتين الأولى والثانية
              </span>
            </div>
            <p style={{ fontSize: '0.84rem', color: '#64748b', marginTop: '0.2rem' }}>
              المتابعة اليومية الدقيقة لطبقات الرصف وإعادة التدوير والأساس الحبيبي والأسفلت بالمرحلتين الأولى والثانية
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
          {!isGuestUser(currentUser) && (
            <>
          {canAccessTwoPhaseReport(currentUser) ? (
            <button 
              className="primary-action-btn" 
              onClick={() => {
                if (typeof window !== 'undefined') {
                  localStorage.setItem('portal_pending_report_category', 'two_phase');
                }
                if (onNavigateTab) onNavigateTab('create-report');
              }}
              style={{ 
                height: '38px', 
                background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)', 
                border: 'none',
                boxShadow: '0 2px 8px rgba(30, 58, 138, 0.25)' 
              }}
            >
              <Layers size={16}/>
              <span>+ إنشاء تقرير إنجاز المرحلتين</span>
            </button>
          ) : (
            <button 
              className="primary-action-btn" 
              onClick={() => onNavigateTab && onNavigateTab('create-report')} 
              style={{ 
                height: '38px', 
                background: 'linear-gradient(135deg, #0f172a 0%, #16a34a 100%)', 
                border: 'none',
                boxShadow: '0 2px 8px rgba(22, 163, 74, 0.25)' 
              }}
            >
              <Milestone size={16}/>
              <span>+ إنشاء تقرير أعمال الطريق</span>
            </button>
          )}

          {/* Direct Edit of Road Daily Report (24/10/2026) */}
          <button 
            type="button"
            onClick={() => setActiveViewMode(prev => prev === 'form' ? 'matrix' : 'form')}
            style={{ 
              height: '38px', 
              background: activeViewMode === 'form' ? '#1e293b' : '#e0f2fe', 
              border: activeViewMode === 'form' ? 'none' : '1.5px solid #0284c7',
              color: activeViewMode === 'form' ? '#ffffff' : '#0369a1',
              borderRadius: '8px',
              padding: '0 1rem',
              fontWeight: 800,
              fontSize: '0.86rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Edit3 size={15}/>
            <span>{activeViewMode === 'form' ? 'الرجوع لمتابعة المسار' : 'تعديل تقرير أعمال الطريق اليومي'}</span>
          </button>
            </>
          )}

          

          <button className="primary-action-btn" onClick={handleExportExcel} style={{ height: '38px', background: '#16a34a', border: 'none' }}>
            <FileSpreadsheet size={16}/>
            <span>تصدير تقرير الإنجاز Excel</span>
          </button>
        </div>
      </div>

      {activeViewMode === 'form' ? (
        <RoadDailyReportForm 
          currentUser={currentUser}
          onSaved={() => {
            fetchProgressReports();
            fetchRoadProgress();
            setActiveViewMode('matrix');
          }}
          onPrintReport={(rep) => setSelectedReportForPrint(rep)}
          onNavigateTab={onNavigateTab}
        />
      ) : (
        <>
      {/* 4 Main Layer Progress KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
        {/* Card 1: FDR */}
        <div className="dashboard-white-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f172a' }}>1. إعادة التدوير (FDR)</span>
            <span className="stock-pill" style={{ fontSize: '0.78rem' }}>{fdrStats.percentage}%</span>
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#2563eb', marginBottom: '0.4rem' }}>
            {fdrStats.meters.toLocaleString()} <span style={{ fontSize: '0.85rem' }}>م.ط</span>
          </div>
          <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${Math.min(100, fdrStats.percentage)}%`, height: '100%', background: '#2563eb' }}/>
          </div>
          <span style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.4rem', display: 'block' }}>منفذ فرمة ثانية مع الإسمنت</span>
        </div>

        {/* Card 2: Aggregate Base */}
        <div className="dashboard-white-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f172a' }}>2. طبقة الأساس الحبيبي</span>
            <span className="stock-pill" style={{ fontSize: '0.78rem', color: '#16a34a' }}>{aggStats.percentage}%</span>
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#16a34a', marginBottom: '0.4rem' }}>
            {aggStats.meters.toLocaleString()} <span style={{ fontSize: '0.85rem' }}>م.ط</span>
          </div>
          <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${Math.min(100, aggStats.percentage)}%`, height: '100%', background: '#16a34a' }}/>
          </div>
          <span style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.4rem', display: 'block' }}>توريد وفرش طبقة الأساس الحبيبي</span>
        </div>

        {/* Card 3: MCO */}
        <div className="dashboard-white-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f172a' }}>3. رش التشريب (MCO)</span>
            <span className="stock-pill" style={{ fontSize: '0.78rem', color: '#ea580c' }}>{mcoStats.percentage}%</span>
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ea580c', marginBottom: '0.4rem' }}>
            {mcoStats.meters.toLocaleString()} <span style={{ fontSize: '0.85rem' }}>م.ط</span>
          </div>
          <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${Math.min(100, mcoStats.percentage)}%`, height: '100%', background: '#ea580c' }}/>
          </div>
          <span style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.4rem', display: 'block' }}>تجهيز لفرش الأسفلت</span>
        </div>

        {/* Card 4: Asphalt */}
        <div className="dashboard-white-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f172a' }}>4. الأسفلت المحسن</span>
            <span className="stock-pill" style={{ fontSize: '0.78rem', color: '#7c3aed' }}>{asphStats.percentage}%</span>
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#7c3aed', marginBottom: '0.4rem' }}>
            {asphStats.meters.toLocaleString()} <span style={{ fontSize: '0.85rem' }}>م.ط</span>
          </div>
          <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${Math.min(100, asphStats.percentage)}%`, height: '100%', background: '#7c3aed' }}/>
          </div>
          <span style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '0.4rem', display: 'block' }}>الطبقة الرابطة والسطحية المكتملة</span>
        </div>
      </div>

      {/* Comprehensive Unified Road Progress Table */}
      <div className="dashboard-white-card" style={{ padding: '1.5rem', marginBottom: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers size={18} color="#2563eb"/>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
              الموقف التنفيذي التفصيلي لبنود وأعمال المسار الميدانية
            </h3>
          </div>

          {/* Phase Filter Tabs */}
          <div style={{ display: 'flex', background: '#f1f5f9', padding: '3px', borderRadius: '8px', gap: '3px' }}>
            <button
              onClick={() => setActivePhase('all')}
              style={{
                border: 'none',
                background: activePhase === 'all' ? '#ffffff' : 'transparent',
                color: activePhase === 'all' ? '#0f172a' : '#64748b',
                fontWeight: activePhase === 'all' ? 800 : 600,
                padding: '0.35rem 0.85rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                cursor: 'pointer',
                boxShadow: activePhase === 'all' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'
              }}
            >
              كل المسار
            </button>
            <button
              onClick={() => setActivePhase('phase1')}
              style={{
                border: 'none',
                background: activePhase === 'phase1' ? '#ffffff' : 'transparent',
                color: activePhase === 'phase1' ? '#ea580c' : '#64748b',
                fontWeight: activePhase === 'phase1' ? 800 : 600,
                padding: '0.35rem 0.85rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                cursor: 'pointer',
                boxShadow: activePhase === 'phase1' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'
              }}
            >
              المرحلة الأولى
            </button>
            <button
              onClick={() => setActivePhase('phase2')}
              style={{
                border: 'none',
                background: activePhase === 'phase2' ? '#ffffff' : 'transparent',
                color: activePhase === 'phase2' ? '#0284c7' : '#64748b',
                fontWeight: activePhase === 'phase2' ? 800 : 600,
                padding: '0.35rem 0.85rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                cursor: 'pointer',
                boxShadow: activePhase === 'phase2' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'
              }}
            >
              المرحلة الثانية
            </button>
          </div>
        </div>

        <div className="responsive-table-wrap" style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
          <table className="custom-table" style={{ width: '100%', minWidth: '1150px' }}>
            <thead>
              <tr>
                <th style={{ width: '125px', textAlign: 'center' }}>المرحلة / القطاع</th>
                <th style={{ minWidth: '200px', textAlign: 'right' }}>البند / الوصف الميداني</th>
                <th style={{ width: '105px', textAlign: 'center' }}>التصنيف الفني</th>
                <th style={{ width: '115px', textAlign: 'center' }}>أعمال اليوم (م.ط)</th>
                <th style={{ width: '120px', textAlign: 'center' }}>الأعمال السابقة (م.ط)</th>
                <th style={{ width: '130px', textAlign: 'center' }}>الإجمالي المنفذ (م.ط)</th>
                <th style={{ width: '105px', textAlign: 'center' }}>المستهدف اليومي</th>
                <th style={{ width: '120px', textAlign: 'center' }}>الزيادة / الفارق</th>
                <th style={{ width: '120px', textAlign: 'center' }}>الجاهز للعمل بالبند</th>
                <th style={{ minWidth: '150px', textAlign: 'right' }}>ملاحظات الموقع</th>
                {!isGuestUser(currentUser) && (
                  <th style={{ width: '75px', textAlign: 'center' }}>تعديل</th>
                )}
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <tr key={item.id}>
                  <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                    <span style={{
                      display: 'inline-block',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.6rem',
                      borderRadius: '6px',
                      background: (item.sector || '').includes('الأولى') ? '#fff7ed' : '#f0f9ff',
                      color: (item.sector || '').includes('الأولى') ? '#c2410c' : '#0369a1',
                      border: `1px solid ${(item.sector || '').includes('الأولى') ? '#fed7aa' : '#bae6fd'}`,
                      whiteSpace: 'nowrap'
                    }}>
                      {item.sector || 'المرحلة الأولى'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', verticalAlign: 'middle' }}>
                    <strong style={{ color: '#0f172a', fontSize: '0.86rem' }}>{item.itemName}</strong>
                  </td>
                  <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                    <span style={{
                      display: 'inline-block',
                      fontSize: '0.74rem',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '6px',
                      background: (item.category || '').includes('أساسية') ? '#eff6ff' : '#f8fafc',
                      color: (item.category || '').includes('أساسية') ? '#2563eb' : '#64748b',
                      border: `1px solid ${(item.category || '').includes('أساسية') ? '#dbeafe' : '#e2e8f0'}`,
                      fontWeight: 700,
                      whiteSpace: 'nowrap'
                    }}>
                      {item.category || 'بنود أساسية'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                    {editingId === item.id ? (
                      <input
                        type="text"
                        inputMode="decimal"
                        dir="ltr"
                        lang="en"
                        className="form-input"
                        value={editMeters}
                        onChange={(e) => setEditMeters(parseFloat(e.target.value) || 0)}
                        style={{ width: '85px', height: '32px', padding: '0.2rem', textAlign: 'center', margin: '0 auto' }}
                      />
                    ) : Number(item.todayMeters) > 0 ? (
                      <span style={{
                        display: 'inline-block',
                        background: '#dcfce7',
                        color: '#15803d',
                        border: '1px solid #bbf7d0',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '6px',
                        fontWeight: 900,
                        fontSize: '0.88rem'
                      }}>
                        +{(Number(item.todayMeters) || 0).toLocaleString()}
                      </span>
                    ) : (
                      <span style={{ color: '#94a3b8', fontWeight: 600 }}>0</span>
                    )}
                  </td>
                  <td style={{ textAlign: 'center', verticalAlign: 'middle', color: '#475569', fontWeight: 600, fontSize: '0.86rem' }}>
                    {(Number(item.previousMeters) || 0).toLocaleString()}
                  </td>
                  <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                    <strong style={{ color: '#0f172a', fontSize: '0.92rem', fontWeight: 900 }}>
                      {(Number(item.totalMeters) || 0).toLocaleString()}
                    </strong>
                  </td>
                  <td style={{ textAlign: 'center', verticalAlign: 'middle', color: '#475569', fontWeight: 700, fontSize: '0.86rem' }}>
                    {(Number(item.dailyTarget) || 0).toLocaleString()}
                  </td>
                  <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '0.2rem 0.55rem',
                      borderRadius: '6px',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      background: Number(item.varianceMeters) > 0 ? '#ecfdf5' : (Number(item.varianceMeters) < 0 ? '#fef2f2' : '#f8fafc'),
                      color: Number(item.varianceMeters) > 0 ? '#059669' : (Number(item.varianceMeters) < 0 ? '#dc2626' : '#94a3b8'),
                      border: `1px solid ${Number(item.varianceMeters) > 0 ? '#a7f3d0' : (Number(item.varianceMeters) < 0 ? '#fecaca' : '#e2e8f0')}`,
                      whiteSpace: 'nowrap'
                    }}>
                      {Number(item.varianceMeters) > 0 ? `+${(Number(item.varianceMeters) || 0).toLocaleString()}` : (Number(item.varianceMeters) || 0).toLocaleString()}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                    <span className="stock-pill" style={{
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      color: '#334155',
                      fontWeight: 800,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '6px',
                      display: 'inline-block',
                      whiteSpace: 'nowrap'
                    }}>
                      {(Number(item.readyLength) || 0).toLocaleString()} م
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', verticalAlign: 'middle', fontSize: '0.82rem', color: '#475569' }}>
                    {editingId === item.id ? (
                      <input
                        type="text"
                        className="form-input"
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        style={{ height: '32px', fontSize: '0.8rem', width: '100%' }}
                      />
                    ) : (
                      item.notes || '—'
                    )}
                  </td>
                  {!isGuestUser(currentUser) && (
                  <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                    {editingId === item.id ? (
                      <div style={{ display: 'flex', gap: '0.25rem', justifyContent: 'center' }}>
                        <button onClick={() => handleSaveEdit(item.id)} style={{ background: '#16a34a', color: '#fff', border: 'none', borderRadius: '4px', padding: '0.25rem 0.5rem', cursor: 'pointer' }} title="حفظ">
                          <Check size={14}/>
                        </button>
                        <button onClick={() => setEditingId(null)} style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', padding: '0.25rem 0.5rem', cursor: 'pointer' }} title="إلغاء">
                          <X size={14}/>
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => { setEditingId(item.id); setEditMeters(item.todayMeters); setEditNotes(item.notes || ''); }} style={{ background: '#f1f5f9', border: 'none', borderRadius: '6px', padding: '0.35rem 0.6rem', cursor: 'pointer', color: '#2563eb' }} title="تعديل منجز اليوم">
                        <Edit3 size={14}/>
                      </button>
                    )}
                  </td>
                  )}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ background: '#f8fafc', fontWeight: 800, borderTop: '2px solid #cbd5e1' }}>
                <td colSpan={10} style={{ textAlign: 'center', color: '#475569', fontSize: '0.88rem', padding: '0.9rem' }}>
                  📌 بيان تقدم بنود الطريق — كل بند يُحسب وتُتابع أطواله مستقلاً طبقاً للمواصفات دون جمع تراكمي بين الطبقات المختلفة
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* 2. Uploaded / Approved Road Progress Reports Section */}
      <div style={{ marginTop: '2.5rem' }}>
        <div style={{
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '14px',
          padding: '1.25rem 1.5rem',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#eff6ff', color: '#1e40af', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Layers size={22} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 900, color: '#0f172a' }}>
                تقارير الأعمال اليومية وإنجاز المرحلتين المعتمدة ({progressReports.length})
              </h3>
              <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                سجل التقارير المرفوعة والمعتمدة لإنجاز المرحلتين الأولى والثانية وبيانات الأعمال اليومية
              </p>
            </div>
          </div>

          {!isGuestUser(currentUser) && (
          <div style={{ display: 'flex', gap: '0.65rem' }}>
            <button
              onClick={() => onNavigateTab && onNavigateTab('upload-reports')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#334155',
                cursor: 'pointer'
              }}
            >
              <span>+ رفع تقرير إنجاز جديد</span>
            </button>

          </div>
          )}
        </div>

        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                <th>رقم التقرير</th>
                <th>التاريخ واليوم</th>
                <th>نوع التقرير المعتمد</th>
                <th>المرحلة</th>
                <th>إنجاز اليوم (م.ط)</th>
                <th>المشرف المعد</th>
                <th>حالة الاعتماد</th>
                <th>الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {progressReports.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '2.5rem', color: '#64748b' }}>
                    <Layers size={32} color="#94a3b8" style={{ margin: '0 auto 0.5rem', display: 'block' }} />
                    <p style={{ margin: 0, fontWeight: 700 }}>لا توجد تقارير إنجاز مرفوعة حالياً.</p>
                    <span style={{ fontSize: '0.8rem' }}>يمكنك رفع تقرير جديد من قسم "رفع ومعالجة التقارير".</span>
                  </td>
                </tr>
              ) : (
                progressReports.map(rep => {
                  const repDate = rep.dateFormatted || (rep.date ? rep.date.split('T')[0] : 'اليوم');
                  const isTwoPhase = Boolean(rep.isTwoPhaseProgressReport || rep.reportType === 'تقرير إنجاز المرحلتين');
                  const hasItems = Array.isArray(rep.items) && rep.items.length > 0;
                  const hasCombined = Array.isArray(rep.combinedItems) && rep.combinedItems.length > 0;

                  return (
                    <tr key={rep.id}>
                      <td>
                        <span className="code-badge" style={{ background: isTwoPhase ? '#eff6ff' : '#f0fdf4', color: isTwoPhase ? '#1d4ed8' : '#15803d' }}>
                          {rep.reportNumber || `#REP-${rep.id}`}
                        </span>
                      </td>
                      <td>
                        <div className="flex-cell">
                          <Calendar size={14} color="#64748b" />
                          <strong>{repDate}</strong>
                          {rep.dayName && <span style={{ fontSize: '0.78rem', color: '#64748b' }}>({rep.dayName})</span>}
                        </div>
                      </td>
                      <td>
                        <span style={{
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontWeight: 800,
                          fontSize: '0.8rem',
                          background: isTwoPhase ? '#dbeafe' : '#dcfce7',
                          color: isTwoPhase ? '#1e40af' : '#166534'
                        }}>
                          {isTwoPhase ? 'تقرير إنجاز المرحلتين (عرضي)' : 'بيان أعمال الطريق اليومي'}
                        </span>
                      </td>
                      <td>
                        <span className="sector-tag">{(rep.sector || '').includes('B') || (rep.sector || '').includes('الثانية') ? 'المرحلة الثانية' : ((rep.sector || '').includes('أوباري') || (rep.sector || '').includes('العام') ? 'المسار العام للطريق' : 'المرحلة الأولى')}</span>
                      </td>
                      <td>
                        {hasItems ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '0.78rem' }}>
                            {rep.items.slice(0, 3).map((it, idx) => (
                              <div key={idx} style={{ whiteSpace: 'nowrap' }}>
                                <span style={{ color: '#475569', fontWeight: 700 }}>{it.item || it.name}: </span>
                                <strong style={{ color: '#15803d' }}>{(Number(String(it.length || 0).replace(/,/g, '')) || 0).toLocaleString()} م.ط</strong>
                              </div>
                            ))}
                            {rep.items.length > 3 && (
                              <span style={{ color: '#64748b', fontSize: '0.72rem' }}>+{rep.items.length - 3} بنود أخرى</span>
                            )}
                          </div>
                        ) : hasCombined ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '0.78rem' }}>
                            {rep.combinedItems.filter(c => Number(c.todayMeters) > 0).slice(0, 3).map((c, idx) => (
                              <div key={idx} style={{ whiteSpace: 'nowrap' }}>
                                <span style={{ color: '#475569', fontWeight: 700 }}>{c.name}: </span>
                                <strong style={{ color: '#15803d' }}>{Number(c.todayMeters).toLocaleString()} م.ط</strong>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span style={{ color: '#64748b', fontSize: '0.8rem' }}>كل بند يحسب مستقلاً</span>
                        )}
                      </td>
                      <td>{rep.uploadedBy || 'المشرف الميداني'}</td>
                      <td>
                        <span style={{ background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 800 }}>
                          ✓ معتمد رسمياً
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                          <button
                            onClick={() => setSelectedReportForPrint(rep)}
                            style={{
                              background: isTwoPhase ? '#eff6ff' : '#f0fdf4',
                              border: isTwoPhase ? '1.5px solid #2563eb' : '1.5px solid #16a34a',
                              borderRadius: '6px',
                              padding: '0.35rem 0.75rem',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              fontSize: '0.78rem',
                              color: isTwoPhase ? '#1e40af' : '#15803d',
                              fontWeight: 800
                            }}
                            title="طباعة التقرير بالنموذج المعتمد"
                          >
                            <Printer size={14} />
                            <span>طباعة النموذج المعتمد</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}

      {/* Official Print Modal */}
      <StationQuantitiesModal
                isOpen={showStationModal}
                onClose={() => setShowStationModal(false)}
            />

            {selectedReportForPrint && (
        <OfficialPrintModal
          report={selectedReportForPrint}
          currentUser={currentUser}
          onClose={() => setSelectedReportForPrint(null)}
        />
      )}
    </div>);
};

export default RoadProgressView;
