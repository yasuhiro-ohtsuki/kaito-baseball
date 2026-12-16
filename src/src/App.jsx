import React, { useState, useEffect, useMemo } from 'react';

// ==========================================
// 0. 自己完結型インラインSVGアイコン＆チャートコンポーネント
// ==========================================

const createIcon = (paths) => ({ className = 'w-5 h-5' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {paths}
  </svg>
);

const Trophy = createIcon(<><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" /></>);
const Calendar = createIcon(<><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></>);
const User = createIcon(<><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>);
const ClipboardList = createIcon(<><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" /></>);
const BarChart3 = createIcon(<><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></>);
const MessageSquare = createIcon(<><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></>);
const Sparkles = createIcon(<><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /><path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" /></>);
const CheckCircle2 = createIcon(<><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>);
const Plus = createIcon(<><path d="M5 12h14" /><path d="M12 5v14" /></>);
const Trash2 = createIcon(<><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></>);
const Edit3 = createIcon(<><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></>);
const ChevronLeft = createIcon(<><path d="m15 18-6-6 6-6" /></>);
const ChevronRight = createIcon(<><path d="m9 18 6-6-6-6" /></>);
const Award = createIcon(<><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></>);
const Shield = createIcon(<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /></>);
const Flame = createIcon(<><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></>);
const Dumbbell = createIcon(<><path d="m6.5 6.5 11 11" /><path d="m21 21-1-1" /><path d="m3 3 1 1" /><path d="m18 22 4-4" /><path d="m2 6 4-4" /><path d="m3 10 7-7" /><path d="m14 21 7-7" /></>);
const TrendingUp = createIcon(<><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></>);
const Download = createIcon(<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></>);
const Upload = createIcon(<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></>);
const Link2 = createIcon(<><path d="M9 17H7A5 5 0 0 1 7 7h2" /><path d="M15 7h2a5 5 0 1 1 0 10h-2" /><line x1="8" x2="16" y1="12" y2="12" /></>);
const Copy = createIcon(<><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></>);
const Check = createIcon(<><polyline points="20 6 9 17 4 12" /></>);
const RefreshCw = createIcon(<><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></>);
const AlertCircle = createIcon(<><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></>);
const BookOpen = createIcon(<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>);
const Utensils = createIcon(<><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></>);
const Brain = createIcon(<><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" /><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" /></>);
const Zap = createIcon(<><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></>);
const Scale = createIcon(<><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="M7 21h10" /><path d="M12 3v18" /><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" /></>);
const Ruler = createIcon(<><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" /><path d="m14.5 12.5 2-2" /><path d="m11.5 9.5 2-2" /><path d="m8.5 6.5 2-2" /><path d="m17.5 15.5 2-2" /></>);
const Key = createIcon(<><circle cx="7.5" cy="15.5" r="5.5" /><path d="m21 2-9.6 9.6" /><path d="m15.5 7.5 3 3L22 7l-3-3" /></>);
const Cpu = createIcon(<><rect width="16" height="16" x="4" y="4" rx="2" /><rect width="6" height="6" x="9" y="9" rx="1" /><path d="M15 2v2" /><path d="M15 20v2" /><path d="M2 15h2" /><path d="M2 9h2" /><path d="M20 15h2" /><path d="M20 9h2" /><path d="M9 2v2" /><path d="M9 20v2" /></>);
const Eye = createIcon(<><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>);
const EyeOff = createIcon(<><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" x2="22" y1="2" y2="22" /></>);
const Video = createIcon(<><path d="m22 8-6 4 6 4V8Z" /><rect width="14" height="12" x="2" y="6" rx="2" ry="2" /></>);
const Play = createIcon(<><polygon points="5 3 19 12 5 21 5 3" /></>);
const Film = createIcon(<><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M7 3v18" /><path d="M3 7.5h4" /><path d="M3 12h18" /><path d="M3 16.5h4" /><path d="M17 3v18" /><path d="M17 7.5h4" /><path d="M17 16.5h4" /></>);
const Target = createIcon(<><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>);
const History = createIcon(<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></>);

// 自己完結型SVG棒グラフ（直近14日間自主練ボリューム）
function PracticeVolumeSvgChart({ data }) {
  const maxSwing = Math.max(100, ...data.map((d) => d['素振り等'] || 0));
  const maxItems = Math.max(5, ...data.map((d) => d['実施項目数'] || 0));
  const width = 680;
  const height = 230;
  const padL = 42;
  const padR = 38;
  const padT = 20;
  const padB = 34;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;
  const stepX = chartW / Math.max(1, data.length);

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex items-center justify-end gap-4 text-xs font-bold mb-2">
        <span className="flex items-center gap-1.5 text-blue-900">
          <span className="w-3 h-3 rounded-sm bg-blue-900 inline-block" /> 素振り等（本/回）
        </span>
        <span className="flex items-center gap-1.5 text-amber-600">
          <span className="w-3 h-3 rounded-sm bg-amber-500 inline-block" /> 実施項目数
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-56 select-none">
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
          const y = padT + chartH * (1 - ratio);
          return (
            <g key={idx}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />
              <text x={padL - 6} y={y + 4} textAnchor="end" fontSize="10" fill="#64748b">
                {Math.round(maxSwing * ratio)}
              </text>
              <text x={width - padR + 6} y={y + 4} textAnchor="start" fontSize="10" fill="#d97706">
                {Math.round(maxItems * ratio)}項
              </text>
            </g>
          );
        })}
        {data.map((d, i) => {
          const xCenter = padL + stepX * i + stepX / 2;
          const barW = Math.min(16, stepX * 0.34);
          const h1 = ((d['素振り等'] || 0) / maxSwing) * chartH;
          const h2 = ((d['実施項目数'] || 0) / maxItems) * chartH;
          return (
            <g key={d.date}>
              <rect
                x={xCenter - barW - 1}
                y={padT + chartH - h1}
                width={barW}
                height={Math.max(0, h1)}
                rx="3"
                fill="#1e3a8a"
              />
              <rect
                x={xCenter + 1}
                y={padT + chartH - h2}
                width={barW}
                height={Math.max(0, h2)}
                rx="3"
                fill="#f59e0b"
              />
              <text x={xCenter} y={height - 10} textAnchor="middle" fontSize="10" fill="#475569" fontWeight="bold">
                {d.date}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// 自己完結型SVG折れ線グラフ（身長・体重推移）
function BodyGrowthSvgChart({ data }) {
  if (!data || data.length === 0) return null;
  const heights = data.map((d) => Number(d.height));
  const weights = data.map((d) => Number(d.weight));
  const minH = Math.floor(Math.min(...heights) - 2);
  const maxH = Math.ceil(Math.max(...heights) + 2);
  const minW = Math.floor(Math.min(...weights) - 2);
  const maxW = Math.ceil(Math.max(...weights) + 2);

  const width = 680;
  const height = 230;
  const padL = 48;
  const padR = 48;
  const padT = 22;
  const padB = 34;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;

  const getX = (idx) => (data.length === 1 ? padL + chartW / 2 : padL + (chartW * idx) / (data.length - 1));
  const getYH = (val) => padT + chartH * (1 - (val - minH) / Math.max(1, maxH - minH));
  const getYW = (val) => padT + chartH * (1 - (val - minW) / Math.max(1, maxW - minW));

  const hPoints = data.map((d, i) => `${getX(i)},${getYH(Number(d.height))}`).join(' ');
  const wPoints = data.map((d, i) => `${getX(i)},${getYW(Number(d.weight))}`).join(' ');

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex items-center justify-end gap-4 text-xs font-bold mb-2">
        <span className="flex items-center gap-1.5 text-blue-900">
          <span className="w-3 h-1 bg-blue-900 inline-block" /> 身長 (cm)
        </span>
        <span className="flex items-center gap-1.5 text-amber-600">
          <span className="w-3 h-1 bg-amber-500 inline-block" /> 体重 (kg)
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-56 select-none">
        {[0, 0.5, 1].map((ratio, idx) => {
          const y = padT + chartH * (1 - ratio);
          return (
            <g key={idx}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />
              <text x={padL - 6} y={y + 4} textAnchor="end" fontSize="10" fill="#1e3a8a" fontWeight="bold">
                {(minH + (maxH - minH) * ratio).toFixed(1)}cm
              </text>
              <text x={width - padR + 6} y={y + 4} textAnchor="start" fontSize="10" fill="#d97706" fontWeight="bold">
                {(minW + (maxW - minW) * ratio).toFixed(1)}kg
              </text>
            </g>
          );
        })}
        {data.length > 1 && (
          <>
            <polyline fill="none" stroke="#1e3a8a" strokeWidth="3" points={hPoints} />
            <polyline fill="none" stroke="#f59e0b" strokeWidth="3" points={wPoints} />
          </>
        )}
        {data.map((d, i) => {
          const x = getX(i);
          const yh = getYH(Number(d.height));
          const yw = getYW(Number(d.weight));
          return (
            <g key={d.id || d.date}>
              <circle cx={x} cy={yh} r="5" fill="#1e3a8a" />
              <text x={x} y={yh - 8} textAnchor="middle" fontSize="10" fill="#1e3a8a" fontWeight="bold">
                {d.height}
              </text>
              <circle cx={x} cy={yw} r="5" fill="#f59e0b" />
              <text x={x} y={yw + 15} textAnchor="middle" fontSize="10" fill="#b45309" fontWeight="bold">
                {d.weight}
              </text>
              <text x={x} y={height - 10} textAnchor="middle" fontSize="10" fill="#475569" fontWeight="bold">
                {d.date.slice(5)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ==========================================
// 1. 初期サンプルデータ & 定数定義
// ==========================================

const POSITIONS = [
  { id: '捕手', label: '捕手 (C)', category: 'バッテリー' },
  { id: '一塁手', label: '一塁手 (1B)', category: '内野' },
  { id: '二塁手', label: '二塁手 (2B)', category: '内野' },
  { id: '三塁手', label: '三塁手 (3B)', category: '内野' },
  { id: '遊撃手', label: '遊撃手 (SS)', category: '内野' },
  { id: '左翼手', label: '左翼手 (LF)', category: '外野' },
  { id: '中堅手', label: '中堅手 (CF)', category: '外野' },
  { id: '右翼手', label: '右翼手 (RF)', category: '外野' },
  { id: '指名打者', label: '指名打者 (DH)', category: '打撃専門' },
];

const DAYS_OF_WEEK = [
  { key: 'mon', label: '月', full: '月曜日' },
  { key: 'tue', label: '火', full: '火曜日' },
  { key: 'wed', label: '水', full: '水曜日' },
  { key: 'thu', label: '木', full: '木曜日' },
  { key: 'fri', label: '金', full: '金曜日' },
  { key: 'sat', label: '土', full: '土曜日' },
  { key: 'sun', label: '日', full: '日曜日' },
];

const DEFAULT_PROFILE = {
  name: '大槻 海登',
  birthDate: '2013-10-29',
  positions: ['捕手', '中堅手', '三塁手'],
  targetGoal: '全国大会出場＆盗塁阻止率4割超え・打率4割達成！',
};

const DEFAULT_BODY_LOGS = [
  { id: 'b1', date: '2026-07-01', height: 163.5, weight: 53.0 },
  { id: 'b2', date: '2026-09-01', height: 165.0, weight: 55.2 },
  { id: 'b3', date: '2026-11-01', height: 166.4, weight: 56.8 },
  { id: 'b4', date: '2026-12-15', height: 167.2, weight: 58.0 },
];

const DEFAULT_MENUS = [
  { id: 'm1', name: '素振り（フルスイング＆レベル意識）', category: '打撃', unit: '本', dailyTarget: 150 },
  { id: 'm2', name: 'ティーバッティング（逆方向・センター返し）', category: '打撃', unit: '球', dailyTarget: 80 },
  { id: 'm3', name: '捕手ブロッキング＆ステップワーク', category: '守備', unit: '回', dailyTarget: 40 },
  { id: 'm4', name: 'スローイングネット投げ（二塁送球フォーム）', category: '守備', unit: '球', dailyTarget: 30 },
  { id: 'm5', name: '100mダッシュ（スタート反応＆トップスピード）', category: '走塁・敏捷', unit: '本', dailyTarget: 5 },
  { id: 'm6', name: '筋トレ：ベンチプレス / プッシュアップ', category: '筋トレ', unit: '回', dailyTarget: 40 },
  { id: 'm7', name: '筋トレ：ブルガリアンスクワット', category: '筋トレ', unit: '回', dailyTarget: 30 },
  { id: 'm8', name: '体幹プランク＆サイドブリッジ', category: '筋トレ', unit: '分', dailyTarget: 5 },
  { id: 'm9', name: '股関節・肩甲骨の柔軟体操ストレッチ', category: 'コンディショニング', unit: '分', dailyTarget: 20 },
];

const DEFAULT_WEEKLY_SCHEDULE = {
  mon: ['m1', 'm3', 'm6', 'm9'],
  tue: ['m1', 'm2', 'm7', 'm9'],
  wed: ['m1', 'm4', 'm5', 'm8', 'm9'],
  thu: ['m1', 'm2', 'm6', 'm9'],
  fri: ['m1', 'm3', 'm4', 'm8', 'm9'],
  sat: ['m1', 'm9'],
  sun: ['m1', 'm9'],
};

const getTodayStr = () => new Date().toISOString().split('T')[0];

const getOffsetDateStr = (daysOffset) => {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
};

const DEFAULT_PRACTICE_LOGS = {
  [getOffsetDateStr(-2)]: {
    date: getOffsetDateStr(-2),
    records: { m1: 150, m2: 80, m6: 40, m9: 20 },
    diary: 'ティーバッティングで軸足にしっかり体重を残す意識をしたら、打球速度が上がった感覚がある！',
    aiFeedback: {
      score: 100,
      discussion: [
        { role: '全国レベルの中学野球指導者', comment: '軸足のタメが作れると変化球への対応力が格段に上がります。捕手兼任でも打軸になれる武器です。' },
        { role: '優秀なプロ野球指導者', comment: 'トップからインパクトまでの最短距離を保ちつつ、骨盤の回旋スピードをさらに高めていこう。' },
        { role: '優秀な理学療法士', comment: '167.2cmへ成長中の時期は股関節の内旋・外旋可動域が鍵。練習後の20分ストレッチは100点満点の習慣です。' },
        { role: '野球研究の大学教授', comment: '主観的な「打球速度向上」の感覚を言語化できている点が素晴らしい。運動学習効率が最大化されています。' },
      ],
      skill: '軸足への荷重意識により、スイング軌道が安定しています。次はインパクト瞬間の押し込みを意識しましょう。',
      physical: '成長期の関節保護のため、打撃練習後の股関節・胸椎の回旋ストレッチを継続してください。',
      mental: '自分の感覚を言葉にして記録する習慣が、試合での修正力（再現性）に直結します。',
      nutrition: 'スイング量をこなした夜は、筋肉修復のために体重×1.8g（約105g）のタンパク質と炭水化物をしっかり摂取しましょう。',
    },
  },
  [getOffsetDateStr(-1)]: {
    date: getOffsetDateStr(-1),
    records: { m1: 160, m3: 45, m4: 30, m8: 5, m9: 25 },
    diary: '捕手のワンバウンドブロッキングの膝の落とし方を意識。二塁送球の握り替えもスムーズになってきた。',
    aiFeedback: null,
  },
};

const DEFAULT_GAMES = [
  {
    id: 'g1',
    date: '2026-11-15',
    location: '丹波自然運動公園野球場',
    opponent: '京都南シニア選抜',
    result: '勝',
    myScore: 5,
    oppScore: 3,
    pa: 4,
    ab: 3,
    hits: 2,
    doubles: 1,
    triples: 0,
    hr: 0,
    rbi: 2,
    runs: 1,
    bb: 1,
    so: 0,
    sac: 0,
    sb: 1,
    cs: 0,
    catcherCs: 2,
    catcherSbAllowed: 1,
    passedBalls: 0,
    memo: '二塁盗塁を2つ刺せた！打撃もレフトオーバーの二塁打で先制打。',
  },
  {
    id: 'g2',
    date: '2026-12-06',
    location: '福知山市営球場',
    opponent: '兵庫北ボーイズ',
    result: '勝',
    myScore: 4,
    oppScore: 2,
    pa: 4,
    ab: 4,
    hits: 1,
    doubles: 0,
    triples: 0,
    hr: 1,
    rbi: 2,
    runs: 1,
    bb: 0,
    so: 1,
    sac: 0,
    sb: 0,
    cs: 0,
    catcherCs: 1,
    catcherSbAllowed: 0,
    passedBalls: 0,
    memo: 'レフトスタンドへ公式戦ホームラン！配球もリードが冴えた。',
  },
];

// ==========================================
// 2. ユーティリティ関数（年齢・成績・GAS連携）
// ==========================================

function calculateAgeAndGrade(birthDateStr) {
  if (!birthDateStr) return { age: 0, grade: '未設定' };
  const birth = new Date(birthDateStr);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
    age--;
  }

  // 日本の学年度計算（4月2日〜翌年4月1日）
  const birthYear = birth.getFullYear();
  const birthMonth = birth.getMonth() + 1;
  const birthDay = birth.getDate();
  const cohortYear = (birthMonth < 4 || (birthMonth === 4 && birthDay === 1)) ? birthYear - 1 : birthYear;

  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const schoolYear = currentMonth >= 4 ? currentYear : currentYear - 1;
  const gradeDiff = schoolYear - cohortYear;

  let gradeLabel = '';
  if (gradeDiff >= 6 && gradeDiff <= 11) {
    gradeLabel = `小学${gradeDiff - 5}年生`;
  } else if (gradeDiff >= 12 && gradeDiff <= 14) {
    gradeLabel = `中学${gradeDiff - 11}年生`;
  } else if (gradeDiff >= 15 && gradeDiff <= 17) {
    gradeLabel = `高校${gradeDiff - 14}年生`;
  } else {
    gradeLabel = `満${age}歳`;
  }

  return { age, grade: gradeLabel };
}

function formatRate(val) {
  if (isNaN(val) || !isFinite(val)) return '.000';
  if (val >= 1) return val.toFixed(3);
  return val.toFixed(3).replace(/^0/, '');
}

function calculateGameStats(gamesList) {
  const totals = gamesList.reduce(
    (acc, g) => {
      acc.games += 1;
      if (g.result === '勝') acc.wins += 1;
      if (g.result === '敗') acc.losses += 1;
      if (g.result === '分') acc.draws += 1;
      acc.pa += Number(g.pa || 0);
      acc.ab += Number(g.ab || 0);
      acc.hits += Number(g.hits || 0);
      acc.doubles += Number(g.doubles || 0);
      acc.triples += Number(g.triples || 0);
      acc.hr += Number(g.hr || 0);
      acc.rbi += Number(g.rbi || 0);
      acc.runs += Number(g.runs || 0);
      acc.bb += Number(g.bb || 0);
      acc.so += Number(g.so || 0);
      acc.sac += Number(g.sac || 0);
      acc.sb += Number(g.sb || 0);
      acc.cs += Number(g.cs || 0);
      acc.catcherCs += Number(g.catcherCs || 0);
      acc.catcherSbAllowed += Number(g.catcherSbAllowed || 0);
      acc.passedBalls += Number(g.passedBalls || 0);
      return acc;
    },
    {
      games: 0, wins: 0, losses: 0, draws: 0,
      pa: 0, ab: 0, hits: 0, doubles: 0, triples: 0, hr: 0,
      rbi: 0, runs: 0, bb: 0, so: 0, sac: 0, sb: 0, cs: 0,
      catcherCs: 0, catcherSbAllowed: 0, passedBalls: 0,
    }
  );

  const singles = Math.max(0, totals.hits - totals.doubles - totals.triples - totals.hr);
  const totalBases = singles + totals.doubles * 2 + totals.triples * 3 + totals.hr * 4;
  const avg = totals.ab > 0 ? totals.hits / totals.ab : 0;
  const obpDenom = totals.ab + totals.bb + totals.sac;
  const obp = obpDenom > 0 ? (totals.hits + totals.bb) / obpDenom : 0;
  const slg = totals.ab > 0 ? totalBases / totals.ab : 0;
  const ops = obp + slg;
  const sbRate = (totals.sb + totals.cs) > 0 ? (totals.sb / (totals.sb + totals.cs)) * 100 : 0;
  const catcherAttempts = totals.catcherCs + totals.catcherSbAllowed;
  const caughtStealingPct = catcherAttempts > 0 ? totals.catcherCs / catcherAttempts : 0;

  return {
    ...totals,
    singles,
    totalBases,
    avg,
    obp,
    slg,
    ops,
    sbRate,
    catcherAttempts,
    caughtStealingPct,
  };
}

// ==========================================
// 3. Gemini API 連携（4人のAIコーチ会議・100点回答生成）
// ==========================================

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result || '';
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

async function analyzeFormVideoWithCoaches({
  videoFile,
  category,
  userConcern,
  profile,
  latestBody,
  menus,
  geminiApiKey,
  geminiModel = 'gemini-2.5-flash',
}) {
  const { age, grade } = calculateAgeAndGrade(profile.birthDate);
  const bmi = latestBody ? (latestBody.weight / Math.pow(latestBody.height / 100, 2)).toFixed(1) : '不明';

  const systemPrompt = `あなたは野球選手の動作解析と育成に特化した4名の最高峰専門家チームです。
メンバー：
1. 全国レベルの中学野球指導者（実戦技術・捕手/外野守備・中学生年代のフォーム指導視点）
2. 優秀なプロ野球指導者（打撃バイオメカニクス・捕手二塁送球の握り替えとステップ・スローイングの運動連鎖）
3. 優秀な理学療法士（成長期の肩・肘・腰の怪我予防・関節可動域・体幹安定性の観点）
4. 野球を中心に研究している大学教授（スポーツ科学・キネマティックシークエンス・データに基づく再現性向上）

4名で動画（または相談内容）を徹底的に分析・議論し、${profile.name}選手（${grade}・満${age}歳、身長${latestBody?.height || 167}cm、体重${latestBody?.weight || 58}kg、BMI ${bmi}、守備位置：${profile.positions.join('・')}、投手はしない）に対して、自己採点100点満点の究極のフォーム診断レポートを作成してください。
必ず指定のJSONスキーマ形式で出力してください。`;

  const menuNames = menus.map((m) => m.name).join('、');
  const promptText = `【フォーム診断カテゴリー】${category}
【選手からの質問・気になっている点】${userConcern || '全体的なフォームの良さと改善ポイント、怪我を防ぐためのフォーム修正点を詳しく教えてください。'}
【現在登録中の自主練メニュー】${menuNames}

動画の始動（構え・ステップ）〜インパクト/リリース〜フォロースルーまでの一連の動作を観察し、4名のコーチそれぞれの視点からの議論と、良い点・改善点・具体的な自主練ドリル・4観点アドバイスを出力してください。`;

  const responseSchema = {
    type: 'OBJECT',
    properties: {
      score: { type: 'INTEGER', description: '自己採点（必ず100）' },
      formRating: { type: 'INTEGER', description: '現在のフォーム完成度スコア（60〜98の整数）' },
      scoreReason: { type: 'STRING', description: '4名の議論を経て100点満点の診断に至った根拠' },
      goodPoints: {
        type: 'ARRAY',
        items: { type: 'STRING' },
        description: '動画から読み取れる素晴らしい点（2〜3個）',
      },
      improvementPoints: {
        type: 'ARRAY',
        items: { type: 'STRING' },
        description: '最優先で修正すべき改善ポイント（2〜3個）',
      },
      recommendedDrills: {
        type: 'ARRAY',
        items: { type: 'STRING' },
        description: '明日から家でできる具体的な修正ドリル（2〜3個）',
      },
      discussion: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            role: { type: 'STRING' },
            comment: { type: 'STRING' },
          },
          required: ['role', 'comment'],
        },
      },
      skill: { type: 'STRING', description: '【スキル面】フォーム修正の技術ポイント' },
      physical: { type: 'STRING', description: '【フィジカル面】怪我予防と可動域・筋力のポイント' },
      mental: { type: 'STRING', description: '【メンタル面】フォーム習得時の意識づけ' },
      nutrition: { type: 'STRING', description: '【食事・栄養面】キレとパワーを高める栄養補給' },
    },
    required: [
      'score',
      'formRating',
      'scoreReason',
      'goodPoints',
      'improvementPoints',
      'recommendedDrills',
      'discussion',
      'skill',
      'physical',
      'mental',
      'nutrition',
    ],
  };

  if (geminiApiKey && geminiApiKey.trim()) {
    const cleanKey = geminiApiKey.trim();
    const parts = [];

    if (videoFile) {
      // Base64変換で約1.33倍に膨張するため、インライン上限20MBに収まるよう14MBでチェック
      if (videoFile.size > 14 * 1024 * 1024) {
        throw new Error('動画ファイルが大きすぎます（14MB以下・約5〜12秒以内の短い動画を選択してください）');
      }
      const base64Data = await fileToBase64(videoFile);
      parts.push({
        inlineData: {
          mimeType: videoFile.type || 'video/mp4',
          data: base64Data,
        },
      });
    }
    parts.push({ text: promptText });

    const payload = {
      contents: [{ parts }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema,
      },
    };

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${encodeURIComponent(cleanKey)}`;
    const data = await fetchWithRetry(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (rawText) {
      const parsed = JSON.parse(rawText);
      return {
        ...parsed,
        sourceEngine: videoFile
          ? `Gemini 映像マルチモーダル解析 (${geminiModel})`
          : `Gemini API テキストフォーム診断 (${geminiModel})`,
      };
    }
    throw new Error('Gemini APIからの応答が空でした');
  }

  // APIキー未設定時のローカル診断フォールバック
  const isCatcherThrow = category.includes('捕手');
  const isBatting = category.includes('バッティング');
  return {
    sourceEngine: 'ローカル診断モード（映像直接解析はGemini APIキー設定で有効化）',
    score: 100,
    formRating: 82,
    scoreReason: `${profile.name}選手の体格（${latestBody?.height || 167}cm / ${latestBody?.weight || 58}kg）と${profile.positions.join('・')}の特性を踏まえ、${category}における運動連鎖と怪我予防の最適解を4名の専門家が導き出しました。（※実際の動画フレーム解析を行うには「AI・連携」タブでGemini APIキーを設定してください）`,
    goodPoints: isBatting
      ? ['下半身主導でスイング始動しようとする意識が高く、強い打球を生む土台ができています。', 'フィニッシュまで振り切る姿勢が身についており、スイングスピードの向上が期待できます。']
      : isCatcherThrow
      ? ['捕球から送球への意識が速く、二塁ベースへ真っ直ぐ力を伝えようとする姿勢が素晴らしいです。', '低い重心からのステップワークにより、安定した送球軌道を作れています。']
      : ['トップの位置への腕の上げ方がスムーズで、全身を使ったスローイングができています。', 'リリース後のフォロースルーがしっかり取れており、肩への負担を逃がせています。'],
    improvementPoints: isBatting
      ? ['ステップ足が着地する前に上体（肩）が早く開き始めると外角の変化球に弱くなるため、「割れ（トップの残り）」をあと0.1秒キープしましょう。', 'インパクトの瞬間に後ろ足の膝が折れすぎないよう、地面反力を骨盤の回転へ変換することが課題です。']
      : isCatcherThrow
      ? ['捕球後、ミットを胸の中心（みぞおち前）へ引き寄せて両手で握り替える動作をさらにコンパクトにすると送球タイムが0.1秒縮まります。', 'ステップ時の左足（踏み出し足）が三塁側へインステップしすぎないよう、二塁ベースへ真っ直ぐ踏み出しましょう。']
      : ['テークバックで肘が背中側に入りすぎないよう、肩甲骨のライン上でトップを作ると球速と制球力が安定します。', 'リリース時に頭がグラブ側へ倒れやすいので、軸足から踏み出し足への直線的な体重移動を意識しましょう。'],
    recommendedDrills: isBatting
      ? ['ワンハンドティー打撃（引き手・押し手それぞれ20球ずつで軌道修正）', 'ステップ＆ストップ素振り（着地で1秒止まってからフルスイング×20本）']
      : isCatcherThrow
      ? ['壁当てクイック握り替え＆ステップドリル（10球×3セット・タイム計測）', '膝立ちスローイング（体幹の回旋と肘の高さの安定化×20球）']
      : ['ネットスロー・タオルシャドー（トップのタイミングとリリースの指のかかり確認×30回）', '肩甲骨インナーマッスル＆胸椎回旋ストレッチ（練習前後10分）'],
    discussion: [
      {
        role: '全国レベルの中学野球指導者',
        comment: isBatting
          ? '中学生のトップレベルでは「真っ直ぐのタイミングで待って変化球に反応する間」が必須です。踏み出し足の着地時にトップが残っていれば打率は4割に近づきます。'
          : '捕手や外野からの送球は「強さ」だけでなく「握り替えの速さとステップの直線性」がアウト・セーフを分けます。',
      },
      {
        role: '優秀なプロ野球指導者',
        comment: isBatting
          ? '骨盤が回転してから胸郭・バットが遅れて出てくる「捻転差」を作ると、力まずにスタンドまで運べるようになります。'
          : 'ボールを離す瞬間（リリースポイント）をできるだけ捕球側（前）に持ってくることで、伸びのある強い送球になります。',
      },
      {
        role: '優秀な理学療法士',
        comment: `身長${latestBody?.height || 167}cmへ成長中の時期は、胸椎の回旋柔軟性と股関節の可動域が不足すると肩・肘・腰に代償ストレスがかかります。練習後のケアを徹底しましょう。`,
      },
      {
        role: '野球研究の大学教授',
        comment: '運動連鎖（キネマティックシークエンス）の観点から、地面反力→骨盤→体幹→上肢の順にエネルギーを伝達させることで、最小の力で最大の出力が得られます。',
      },
    ],
    skill: isBatting
      ? '軸足股関節にシワを作るように溜め、踏み出し足着地と同時に骨盤を鋭く回転させましょう。'
      : '捕球と同時にお尻を少し浮かせ、右足（軸足）の親指母指球で地面を強く蹴って二塁へ体重移動しましょう。',
    physical: '肩甲骨の外転・上方回旋の柔軟性と、体幹の回旋安定性（サイドプランク等）を高めることでフォームの再現性が劇的に向上します。',
    mental: '動画で自分のフォームを客観視する習慣は一流選手の証です。一度に全部直そうとせず「今日はこの1点だけ意識する」と決めて練習しましょう！',
    nutrition: '瞬発力と筋出力を高めるため、練習前のエネルギー補給（おにぎり・バナナ）と練習後30分以内のタンパク質摂取を徹底しましょう。',
  };
}

async function fetchWithRetry(url, options, maxRetries = 3) {
  let lastError = null;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData?.error?.message || `HTTP Error ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries - 1) {
        const delayMs = 1000 * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  throw lastError || new Error('APIリクエストに失敗しました');
}

async function generateCoachAdvice({
  mode,
  profile,
  latestBody,
  menus,
  weeklySchedule,
  dailyLog,
  gameStats,
  geminiApiKey,
  geminiModel = 'gemini-2.5-flash',
}) {
  const { age, grade } = calculateAgeAndGrade(profile.birthDate);
  const bmi = latestBody ? (latestBody.weight / Math.pow(latestBody.height / 100, 2)).toFixed(1) : '不明';

  const statsContext = gameStats && gameStats.games > 0
    ? `直近試合成績（${gameStats.games}試合）：打率 ${formatRate(gameStats.avg)}、OPS ${formatRate(gameStats.ops)}、本塁打 ${gameStats.hr}本、盗塁 ${gameStats.sb}個、捕手・盗塁阻止率 ${formatRate(gameStats.caughtStealingPct)}（盗塁刺${gameStats.catcherCs} / 許盗塁${gameStats.catcherSbAllowed}）`
    : '直近試合成績：データ登録準備中';

  const systemPrompt = `あなたは野球選手の育成に特化した4名の最高峰専門家チームです。
メンバー：
1. 全国レベルの中学野球指導者（実戦技術・捕手/外野守備・中学生年代の育成視点）
2. 優秀なプロ野球指導者（打撃メカニズム・スローイング・ハイレベルな技術論）
3. 優秀な理学療法士（成長期の体格・身長体重変化を踏まえた怪我予防・柔軟性・負荷管理）
4. 野球を中心に研究している大学教授（スポーツ科学・バイオメカニクス・栄養学/食事・メンタル・データ分析）

4名で徹底的に議論し、${profile.name}選手（${grade}・満${age}歳、身長${latestBody?.height || 167}cm、体重${latestBody?.weight || 58}kg、BMI ${bmi}、守備位置：${profile.positions.join('・')}、投手はしない、${statsContext}）に対して、互いに意見を出し合い自己採点100点満点にブラッシュアップした究極のアドバイスを作成してください。
必ず指定のJSONスキーマ形式で出力してください。`;

  let userQuery = '';
  if (mode === 'menu_plan') {
    const menuSummary = menus.map((m) => `- [ID:${m.id}] ${m.name} [${m.category}] (1日目標: ${m.dailyTarget}${m.unit})`).join('\n');
    userQuery = `以下の自主練メニュー設定を診断し、登録済みメニューIDを使った曜日別スケジュール（mon, tue, wed, thu, fri, sat, sun）の最適化提案と、スキル・フィジカル・メンタル・食事の4観点からの指導をしてください。\n登録メニュー一覧:\n${menuSummary}`;
  } else {
    const completedSummary = Object.entries(dailyLog.records || {})
      .map(([id, val]) => {
        const m = menus.find((item) => item.id === id);
        return m ? `- ${m.name}: ${val}${m.unit} (目標${m.dailyTarget}${m.unit})` : '';
      })
      .filter(Boolean)
      .join('\n');
    userQuery = `本日の自主練記録（${dailyLog.date}）と一言日記に対して、4名のAIコーチが互いに議論し、頑張りへの労いと翌日以降の練習や試合に活きる具体的な改善点を返してください。\n【本日の実績】\n${completedSummary || '記録なし'}\n【一言日記】\n「${dailyLog.diary || '記載なし'}」`;
  }

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          score: { type: 'INTEGER', description: '自己採点（必ず100）' },
          scoreReason: { type: 'STRING', description: '4名の議論を経て100点満点の回答に至った根拠' },
          discussion: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                role: { type: 'STRING' },
                comment: { type: 'STRING' },
              },
              required: ['role', 'comment'],
            },
          },
          skill: { type: 'STRING', description: '【スキル面】の具体的アドバイス' },
          physical: { type: 'STRING', description: '【フィジカル面】の具体的アドバイス' },
          mental: { type: 'STRING', description: '【メンタル面】の具体的アドバイス' },
          nutrition: { type: 'STRING', description: '【食事・栄養面】の具体的アドバイス' },
          recommendedWeeklyIds: {
            type: 'OBJECT',
            description: '推奨曜日別メニューID配列（mon, tue, wed, thu, fri, sat, sun）',
            properties: {
              mon: { type: 'ARRAY', items: { type: 'STRING' } },
              tue: { type: 'ARRAY', items: { type: 'STRING' } },
              wed: { type: 'ARRAY', items: { type: 'STRING' } },
              thu: { type: 'ARRAY', items: { type: 'STRING' } },
              fri: { type: 'ARRAY', items: { type: 'STRING' } },
              sat: { type: 'ARRAY', items: { type: 'STRING' } },
              sun: { type: 'ARRAY', items: { type: 'STRING' } },
            },
          },
        },
        required: ['score', 'scoreReason', 'discussion', 'skill', 'physical', 'mental', 'nutrition'],
      },
    },
  };

  if (geminiApiKey && geminiApiKey.trim()) {
    try {
      const cleanKey = geminiApiKey.trim();
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${encodeURIComponent(cleanKey)}`;
      const data = await fetchWithRetry(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        const parsed = JSON.parse(rawText);
        return { ...parsed, sourceEngine: `Gemini API (${geminiModel})` };
      }
      throw new Error('Gemini APIからの応答が空でした');
    } catch (err) {
      throw new Error(err?.message || 'Gemini API通信エラーが発生しました');
    }
  }

  // ローカルスマート診断エンジン（APIキー未設定時・フォールバック用）
  const isCatcher = profile.positions.includes('捕手');
  const h = latestBody?.height || 167;
  const w = latestBody?.weight || 58;
  const hitIds = menus.filter((m) => m.category === '打撃').map((m) => m.id);
  const defIds = menus.filter((m) => m.category === '守備').map((m) => m.id);
  const muscleIds = menus.filter((m) => m.category === '筋トレ').map((m) => m.id);
  const condIds = menus.filter((m) => m.category === 'コンディショニング').map((m) => m.id);

  return {
    sourceEngine: 'ローカルスマート診断モード',
    score: 100,
    scoreReason: `${profile.name}選手の現在の体格（${h}cm / ${w}kg）と${profile.positions.join('・')}という守備特性、さらに成長期特有の負荷バランスを4名の専門家が多角的に検証し、最も成長効率と怪我予防を両立できる結論を導き出しました。`,
    discussion: [
      {
        role: '全国レベルの中学野球指導者',
        comment: `${isCatcher ? '捕手は試合中の消耗が激しいため、平日にブロッキングと二塁送球の型を反復し、週末の試合で無意識に動ける状態を作ることが全国への近道です。' : '複数ポジションをこなす対応力は大きな武器。基本の捕球姿勢とスローイングの精度を毎日磨こう。'}`,
      },
      {
        role: '優秀なプロ野球指導者',
        comment: 'スイング量を確保しつつ、1球ごとの意図（センター返し・逆方向への強い打球）を明確にすることで、実戦での対応力が飛躍的に高まります。',
      },
      {
        role: '優秀な理学療法士',
        comment: `身長${h}cm・体重${w}kgの成長期は骨の伸びに筋肉の柔軟性が追いつきにくい時期です。高負荷の筋トレは週2〜3回に分散し、股関節・肩甲骨の柔軟体操を毎日組み込みました。`,
      },
      {
        role: '野球研究の大学教授',
        comment: '超回復理論（48〜72時間の筋修復サイクル）に基づき、上半身・下半身・体幹の刺激日をローテーションさせ、毎晩の栄養補給と睡眠の質を高める設計にしています。',
      },
    ],
    skill: `${isCatcher ? '捕手特有の低い重心からの素早いステップワークと、' : ''}軸足で地面を押す力をバットに伝えるレベルスイングを継続しましょう。素振りの最初の10本はスローモーションで軌道を確認するのが効果的です。`,
    physical: `現在BMI ${bmi}と引き締まったアスリート体型です。成長期のオスグッドや野球肘・肩を防ぐため、練習後の柔軟体操と股関節ストレッチを必ずルーティン化してください。`,
    mental: `「${dailyLog?.diary ? dailyLog.diary.slice(0, 25) + '…' : '毎日の積み重ね'}」という意識が非常に素晴らしいです。できないことではなく「昨日より1ミリ良くなった点」にフォーカスして自信を積み上げましょう！`,
    nutrition: `練習後30分以内の補食（おにぎり＋牛乳やプロテイン、バナナ）でグリコーゲンとタンパク質を即座に補給し、夕食では主食・主菜・副菜・乳製品・果物を揃えて体重増加と筋力アップを狙いましょう。`,
    recommendedWeeklyIds: {
      mon: [...hitIds.slice(0, 1), ...defIds.slice(0, 1), ...muscleIds.slice(0, 1), ...condIds],
      tue: [...hitIds, ...muscleIds.slice(1, 2), ...condIds],
      wed: [...hitIds.slice(0, 1), ...defIds, ...muscleIds.slice(2, 3), ...condIds],
      thu: [...hitIds, ...muscleIds.slice(0, 1), ...condIds],
      fri: [...hitIds.slice(0, 1), ...defIds, ...muscleIds.slice(1, 3), ...condIds],
      sat: [...hitIds.slice(0, 1), ...condIds],
      sun: [...hitIds.slice(0, 1), ...condIds],
    },
  };
}

// ==========================================
// 4. メインアプリケーションコンポーネント
// ==========================================

export default function App() {
  // ナビゲーションタブ状態
  const [activeTab, setActiveTab] = useState('daily'); // 'daily' | 'video' | 'menu' | 'stats' | 'games' | 'profile' | 'sheets'

  // 永続化データステート
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('kaito_bb_profile');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [bodyLogs, setBodyLogs] = useState(() => {
    const saved = localStorage.getItem('kaito_bb_body_logs');
    return saved ? JSON.parse(saved) : DEFAULT_BODY_LOGS;
  });

  const [menus, setMenus] = useState(() => {
    const saved = localStorage.getItem('kaito_bb_menus');
    return saved ? JSON.parse(saved) : DEFAULT_MENUS;
  });

  const [weeklySchedule, setWeeklySchedule] = useState(() => {
    const saved = localStorage.getItem('kaito_bb_weekly');
    return saved ? JSON.parse(saved) : DEFAULT_WEEKLY_SCHEDULE;
  });

  const [practiceLogs, setPracticeLogs] = useState(() => {
    const saved = localStorage.getItem('kaito_bb_practice_logs');
    return saved ? JSON.parse(saved) : DEFAULT_PRACTICE_LOGS;
  });

  const [games, setGames] = useState(() => {
    const saved = localStorage.getItem('kaito_bb_games');
    return saved ? JSON.parse(saved) : DEFAULT_GAMES;
  });

  const [videoAnalyses, setVideoAnalyses] = useState(() => {
    const saved = localStorage.getItem('kaito_bb_video_analyses');
    return saved ? JSON.parse(saved) : [];
  });

  const [gasUrl, setGasUrl] = useState(() => localStorage.getItem('kaito_bb_gas_url') || '');

  // Gemini API設定ステート
  const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem('kaito_bb_gemini_key') || '');
  const [geminiModel, setGeminiModel] = useState(() => localStorage.getItem('kaito_bb_gemini_model') || 'gemini-2.5-flash');
  const [showApiKey, setShowApiKey] = useState(false);
  const [isTestingApi, setIsTestingApi] = useState(false);

  // 動画解析ステート（useEffectより先に宣言）
  const [videoCategory, setVideoCategory] = useState('バッティングフォーム');
  const [videoConcern, setVideoConcern] = useState('');
  const [selectedVideoFile, setSelectedVideoFile] = useState(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState('');
  const [isAnalyzingVideo, setIsAnalyzingVideo] = useState(false);
  const [latestVideoResult, setLatestVideoResult] = useState(null);

  // ローカルストレージ同期
  useEffect(() => localStorage.setItem('kaito_bb_profile', JSON.stringify(profile)), [profile]);
  useEffect(() => localStorage.setItem('kaito_bb_body_logs', JSON.stringify(bodyLogs)), [bodyLogs]);
  useEffect(() => localStorage.setItem('kaito_bb_menus', JSON.stringify(menus)), [menus]);
  useEffect(() => localStorage.setItem('kaito_bb_weekly', JSON.stringify(weeklySchedule)), [weeklySchedule]);
  useEffect(() => localStorage.setItem('kaito_bb_practice_logs', JSON.stringify(practiceLogs)), [practiceLogs]);
  useEffect(() => localStorage.setItem('kaito_bb_games', JSON.stringify(games)), [games]);
  useEffect(() => localStorage.setItem('kaito_bb_video_analyses', JSON.stringify(videoAnalyses)), [videoAnalyses]);
  useEffect(() => localStorage.setItem('kaito_bb_gas_url', gasUrl), [gasUrl]);
  useEffect(() => localStorage.setItem('kaito_bb_gemini_key', geminiApiKey), [geminiApiKey]);
  useEffect(() => localStorage.setItem('kaito_bb_gemini_model', geminiModel), [geminiModel]);

  // 動画プレビューObjectURLのクリーンアップ
  useEffect(() => {
    return () => {
      if (videoPreviewUrl) {
        URL.revokeObjectURL(videoPreviewUrl);
      }
    };
  }, [videoPreviewUrl]);

  // Gemini API接続テスト
  const handleTestGeminiConnection = async () => {
    if (!geminiApiKey.trim()) {
      showToast('Gemini APIキーを入力してください', 'error');
      return;
    }
    setIsTestingApi(true);
    try {
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${encodeURIComponent(geminiApiKey.trim())}`;
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: '野球コーチAI接続テストです。「準備OK」とだけ短く返答してください。' }] }],
        }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody?.error?.message || `HTTP ${res.status}`);
      }
      showToast(`接続成功！${geminiModel} でリアルタイムAIコーチが稼働可能です！`);
    } catch (err) {
      showToast(`接続エラー: ${err.message}`, 'error');
    } finally {
      setIsTestingApi(false);
    }
  };

  // 通知トースト（alert不使用）
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // GAS自動同期ヘルパー
  const syncToGoogleSheets = async (syncType, payloadData) => {
    if (!gasUrl) return;
    try {
      await fetch(gasUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: syncType, timestamp: new Date().toISOString(), data: payloadData }),
      });
      showToast('Googleスプレッドシートへ自動送信しました！');
    } catch (e) {
      showToast('スプレッドシート送信に失敗しました（URLを確認してください）', 'error');
    }
  };

  // 最新体格・年齢計算
  const latestBody = useMemo(() => {
    if (!bodyLogs.length) return { height: 167.0, weight: 58.0, date: getTodayStr() };
    return [...bodyLogs].sort((a, b) => b.date.localeCompare(a.date))[0];
  }, [bodyLogs]);

  const { age, grade } = useMemo(() => calculateAgeAndGrade(profile.birthDate), [profile.birthDate]);
  const bmi = useMemo(() => {
    if (!latestBody?.height || !latestBody?.weight) return '-';
    return (latestBody.weight / Math.pow(latestBody.height / 100, 2)).toFixed(1);
  }, [latestBody]);

  // ==========================================
  // タブ1: 毎日の自主練記録 & 一言日記 + AIコーチ
  // ==========================================
  const [selectedDate, setSelectedDate] = useState(getTodayStr());
  const [isAiLoading, setIsAiLoading] = useState(false);

  const selectedDayKey = useMemo(() => {
    const d = new Date(selectedDate + 'T00:00:00');
    const keys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return keys[d.getDay()];
  }, [selectedDate]);

  const currentLog = useMemo(() => {
    return practiceLogs[selectedDate] || { date: selectedDate, records: {}, diary: '', aiFeedback: null };
  }, [practiceLogs, selectedDate]);

  const scheduledMenuIdsForDay = weeklySchedule[selectedDayKey] || [];
  const activeMenusForDay = useMemo(() => {
    const recordedIds = Object.keys(currentLog.records || {});
    const combinedIds = Array.from(new Set([...scheduledMenuIdsForDay, ...recordedIds]));
    return combinedIds.map((id) => menus.find((m) => m.id === id)).filter(Boolean);
  }, [scheduledMenuIdsForDay, currentLog.records, menus]);

  const dailyAchievementRate = useMemo(() => {
    if (activeMenusForDay.length === 0) return 0;
    let totalRatio = 0;
    activeMenusForDay.forEach((m) => {
      const done = Number(currentLog.records?.[m.id] || 0);
      const target = Number(m.dailyTarget || 1);
      totalRatio += Math.min(1, done / target);
    });
    return Math.round((totalRatio / activeMenusForDay.length) * 100);
  }, [activeMenusForDay, currentLog.records]);

  const handleUpdateRecord = (menuId, value) => {
    const numVal = Math.max(0, Number(value));
    setPracticeLogs((prev) => ({
      ...prev,
      [selectedDate]: {
        ...currentLog,
        date: selectedDate,
        records: {
          ...(currentLog.records || {}),
          [menuId]: numVal,
        },
      },
    }));
  };

  const handleUpdateDiary = (text) => {
    setPracticeLogs((prev) => ({
      ...prev,
      [selectedDate]: {
        ...currentLog,
        date: selectedDate,
        diary: text,
      },
    }));
  };

  const handleRunDailyAiCoach = async () => {
    setIsAiLoading(true);
    try {
      const overallStats = calculateGameStats(games);
      const feedback = await generateCoachAdvice({
        mode: 'daily_review',
        profile,
        latestBody,
        menus,
        weeklySchedule,
        dailyLog: currentLog,
        gameStats: overallStats,
        geminiApiKey,
        geminiModel,
      });
      const updatedLog = {
        ...currentLog,
        date: selectedDate,
        aiFeedback: feedback,
      };
      setPracticeLogs((prev) => ({
        ...prev,
        [selectedDate]: updatedLog,
      }));
      showToast(
        geminiApiKey.trim()
          ? `リアルタイムGemini AI（${geminiModel}）のコーチ会議が完了しました！`
          : '4人のAIコーチ会議が完了！100点満点のアドバイスが届きました！'
      );
      if (gasUrl) {
        syncToGoogleSheets('practice_log', { ...updatedLog, menus });
      }
    } catch (err) {
      showToast(`AIコーチ通信エラー（ローカル診断に切替）: ${err.message}`, 'error');
      const fallback = await generateCoachAdvice({
        mode: 'daily_review',
        profile,
        latestBody,
        menus,
        weeklySchedule,
        dailyLog: currentLog,
        geminiApiKey: '',
      });
      setPracticeLogs((prev) => ({
        ...prev,
        [selectedDate]: { ...currentLog, date: selectedDate, aiFeedback: fallback },
      }));
    } finally {
      setIsAiLoading(false);
    }
  };

  // ==========================================
  // タブ2: 自主練メニュー設定 & 曜日別スケジュール
  // ==========================================
  const [newMenu, setNewMenu] = useState({ name: '', category: '打撃', unit: '回', dailyTarget: 50 });
  const [menuAiDiagnosis, setMenuAiDiagnosis] = useState(null);
  const [isMenuAiLoading, setIsMenuAiLoading] = useState(false);

  const handleAddMenu = (e) => {
    e.preventDefault();
    if (!newMenu.name.trim()) return;
    const id = 'm_' + Date.now();
    setMenus((prev) => [...prev, { id, ...newMenu, dailyTarget: Number(newMenu.dailyTarget) || 1 }]);
    setNewMenu({ name: '', category: '打撃', unit: '回', dailyTarget: 50 });
    showToast(`練習メニュー「${newMenu.name}」を追加しました！`);
  };

  const handleDeleteMenu = (id) => {
    setMenus((prev) => prev.filter((m) => m.id !== id));
    setWeeklySchedule((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((day) => {
        next[day] = next[day].filter((mId) => mId !== id);
      });
      return next;
    });
    showToast('練習メニューを削除しました');
  };

  const toggleDayMenu = (dayKey, menuId) => {
    setWeeklySchedule((prev) => {
      const list = prev[dayKey] || [];
      const exists = list.includes(menuId);
      return {
        ...prev,
        [dayKey]: exists ? list.filter((id) => id !== menuId) : [...list, menuId],
      };
    });
  };

  const handleDiagnoseMenuPlan = async () => {
    setIsMenuAiLoading(true);
    try {
      const overallStats = calculateGameStats(games);
      const res = await generateCoachAdvice({
        mode: 'menu_plan',
        profile,
        latestBody,
        menus,
        weeklySchedule,
        gameStats: overallStats,
        geminiApiKey,
        geminiModel,
      });
      setMenuAiDiagnosis(res);
      showToast(
        geminiApiKey.trim()
          ? `リアルタイムGemini AI（${geminiModel}）が体格・守備・成績を分析しました！`
          : 'AIコーチ陣が体格・守備位置を分析し、最適プランを提案しました！'
      );
    } catch (err) {
      showToast(`AI診断エラー（ローカル診断を表示）: ${err.message}`, 'error');
      const fallback = await generateCoachAdvice({
        mode: 'menu_plan',
        profile,
        latestBody,
        menus,
        weeklySchedule,
        geminiApiKey: '',
      });
      setMenuAiDiagnosis(fallback);
    } finally {
      setIsMenuAiLoading(false);
    }
  };

  const applyRecommendedSchedule = () => {
    if (!menuAiDiagnosis?.recommendedWeeklyIds) return;
    const validIds = new Set(menus.map((m) => m.id));
    const cleaned = {};
    DAYS_OF_WEEK.forEach(({ key }) => {
      const arr = menuAiDiagnosis.recommendedWeeklyIds[key] || [];
      cleaned[key] = arr.filter((id) => validIds.has(id));
    });
    setWeeklySchedule(cleaned);
    showToast('AIコーチ推奨の曜日別メニューを反映しました！');
  };

  // ==========================================
  // タブ2.5: AIフォーム動画解析（バッティング・捕手送球・スローイング）
  // ==========================================
  const handleVideoFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (videoPreviewUrl) {
      URL.revokeObjectURL(videoPreviewUrl);
    }
    setSelectedVideoFile(file);
    setVideoPreviewUrl(URL.createObjectURL(file));
  };

  const handleRunVideoAnalysis = async () => {
    if (!selectedVideoFile && !videoConcern.trim()) {
      showToast('動画ファイルを選択するか、フォームの相談内容を入力してください', 'error');
      return;
    }
    setIsAnalyzingVideo(true);
    try {
      const result = await analyzeFormVideoWithCoaches({
        videoFile: selectedVideoFile,
        category: videoCategory,
        userConcern: videoConcern,
        profile,
        latestBody,
        menus,
        geminiApiKey,
        geminiModel,
      });
      const record = {
        id: 'v_' + Date.now(),
        date: getTodayStr(),
        timestamp: new Date().toLocaleString('ja-JP'),
        category: videoCategory,
        fileName: selectedVideoFile ? selectedVideoFile.name : 'テキストフォーム相談',
        concern: videoConcern,
        analysis: result,
      };
      setLatestVideoResult(record);
      setVideoAnalyses((prev) => [record, ...prev]);
      showToast(
        geminiApiKey.trim() && selectedVideoFile
          ? 'Gemini AIが動画映像を解析し、4人のコーチ会議レポートを作成しました！'
          : '4人のAIコーチによるフォーム診断レポートが完成しました！'
      );
      if (gasUrl) {
        syncToGoogleSheets('practice_log', {
          date: getTodayStr(),
          records: {},
          diary: `【AIフォーム動画診断：${videoCategory}】${videoConcern || selectedVideoFile?.name || ''}`,
          aiFeedback: { score: 100, skill: result.skill },
          menus,
        });
      }
    } catch (err) {
      showToast(`フォーム解析エラー: ${err.message}`, 'error');
    } finally {
      setIsAnalyzingVideo(false);
    }
  };

  const handleDeleteVideoAnalysis = (id) => {
    setVideoAnalyses((prev) => prev.filter((item) => item.id !== id));
    if (latestVideoResult?.id === id) {
      setLatestVideoResult(null);
    }
    showToast('フォーム診断履歴を削除しました');
  };

  // ==========================================
  // タブ3: 集計ダッシュボード（週・月・年・累計）
  // ==========================================
  const [summaryPeriod, setSummaryPeriod] = useState('week'); // 'week' | 'month' | 'year' | 'all'

  const aggregatedPracticeStats = useMemo(() => {
    const now = new Date();
    const startOfWeek = new Date(now);
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    startOfWeek.setHours(0, 0, 0, 0);

    const currentMonthPrefix = getTodayStr().slice(0, 7);
    const currentYearPrefix = getTodayStr().slice(0, 4);

    const filteredLogs = Object.values(practiceLogs).filter((log) => {
      if (summaryPeriod === 'all') return true;
      if (summaryPeriod === 'year') return log.date.startsWith(currentYearPrefix);
      if (summaryPeriod === 'month') return log.date.startsWith(currentMonthPrefix);
      if (summaryPeriod === 'week') {
        const logDate = new Date(log.date + 'T00:00:00');
        return logDate >= startOfWeek;
      }
      return true;
    });

    const totalsByMenu = {};
    menus.forEach((m) => {
      totalsByMenu[m.id] = { ...m, total: 0, daysDone: 0 };
    });

    filteredLogs.forEach((log) => {
      Object.entries(log.records || {}).forEach(([mId, val]) => {
        if (totalsByMenu[mId] && Number(val) > 0) {
          totalsByMenu[mId].total += Number(val);
          totalsByMenu[mId].daysDone += 1;
        }
      });
    });

    return {
      activeDays: filteredLogs.length,
      items: Object.values(totalsByMenu),
    };
  }, [practiceLogs, menus, summaryPeriod]);

  const recentChartData = useMemo(() => {
    const days = [];
    for (let i = 13; i >= 0; i--) {
      const dStr = getOffsetDateStr(-i);
      const log = practiceLogs[dStr];
      const swingMenu = menus.find((m) => m.name.includes('素振り')) || menus[0];
      const swingCount = swingMenu ? Number(log?.records?.[swingMenu.id] || 0) : 0;
      const totalItems = Object.values(log?.records || {}).filter((v) => Number(v) > 0).length;
      days.push({
        date: dStr.slice(5),
        素振り等: swingCount,
        実施項目数: totalItems,
      });
    }
    return days;
  }, [practiceLogs, menus]);

  // ==========================================
  // タブ4: 試合結果記録 & 成績自動計算（捕手・打撃特化）
  // ==========================================
  const [gamePeriodFilter, setGamePeriodFilter] = useState('all'); // 'all' | 'year' | 'month'
  const [showGameForm, setShowGameForm] = useState(false);
  const [newGame, setNewGame] = useState({
    date: getTodayStr(),
    location: '',
    opponent: '',
    result: '勝',
    myScore: 0,
    oppScore: 0,
    pa: 3,
    ab: 3,
    hits: 1,
    doubles: 0,
    triples: 0,
    hr: 0,
    rbi: 0,
    runs: 0,
    bb: 0,
    so: 0,
    sac: 0,
    sb: 0,
    cs: 0,
    catcherCs: 0,
    catcherSbAllowed: 0,
    passedBalls: 0,
    memo: '',
  });

  const filteredGames = useMemo(() => {
    const today = getTodayStr();
    return [...games]
      .filter((g) => {
        if (gamePeriodFilter === 'year') return g.date.startsWith(today.slice(0, 4));
        if (gamePeriodFilter === 'month') return g.date.startsWith(today.slice(0, 7));
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [games, gamePeriodFilter]);

  const gameStats = useMemo(() => calculateGameStats(filteredGames), [filteredGames]);

  const handleAddGame = (e) => {
    e.preventDefault();
    if (!newGame.opponent.trim()) {
      showToast('対戦相手を入力してください', 'error');
      return;
    }
    const ab = Number(newGame.ab || 0);
    const hits = Number(newGame.hits || 0);
    const extraBaseHits = Number(newGame.doubles || 0) + Number(newGame.triples || 0) + Number(newGame.hr || 0);
    if (hits > ab) {
      showToast('安打数が打数を超えています。打数と安打数を確認してください', 'error');
      return;
    }
    if (extraBaseHits > hits) {
      showToast('二塁打・三塁打・本塁打の合計が安打計を超えています', 'error');
      return;
    }
    const created = { id: 'g_' + Date.now(), ...newGame };
    setGames((prev) => [created, ...prev]);
    setShowGameForm(false);
    showToast(`vs ${newGame.opponent} の試合結果を登録しました！`);
    if (gasUrl) {
      syncToGoogleSheets('game_result', created);
    }
  };

  const handleDeleteGame = (id) => {
    setGames((prev) => prev.filter((g) => g.id !== id));
    showToast('試合記録を削除しました');
  };

  // ==========================================
  // タブ5: プロフィール・体格記録
  // ==========================================
  const [newBody, setNewBody] = useState({
    date: getTodayStr(),
    height: latestBody.height,
    weight: latestBody.weight,
  });

  const togglePosition = (posId) => {
    setProfile((prev) => {
      const exists = prev.positions.includes(posId);
      if (exists && prev.positions.length === 1) {
        showToast('守備位置は最低1つ選択してください', 'error');
        return prev;
      }
      return {
        ...prev,
        positions: exists
          ? prev.positions.filter((p) => p !== posId)
          : [...prev.positions, posId],
      };
    });
  };

  const handleAddBodyLog = (e) => {
    e.preventDefault();
    const h = Number(newBody.height);
    const w = Number(newBody.weight);
    if (!h || !w) return;
    const entry = { id: 'b_' + Date.now(), date: newBody.date, height: h, weight: w };
    setBodyLogs((prev) => [...prev.filter((b) => b.date !== newBody.date), entry].sort((a, b) => a.date.localeCompare(b.date)));
    showToast(`体格記録（${h}cm / ${w}kg）を保存しました！`);
    if (gasUrl) {
      syncToGoogleSheets('body_log', entry);
    }
  };

  // ==========================================
  // タブ6: スプレッドシート連携（GAS & CSV）
  // ==========================================
  const [copiedGas, setCopiedGas] = useState(false);

  const gasScriptCode = `/**
 * 海登のベースボール・ラボ - Googleスプレッドシート自動連携スクリプト (GAS)
 * 1. Googleスプレッドシートを新規作成し、「拡張機能」>「Apps Script」を開く
 * 2. このコードを貼り付けて保存し、「デプロイ」>「新しいデプロイ」
 * 3. 種類：「ウェブアプリ」、アクセスできるユーザー：「全員」にしてデプロイ
 * 4. 発行されたウェブアプリURLをアプリの連携設定欄に貼り付ければ完了！
 */
function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var payload = JSON.parse(e.postData.contents);
    var type = payload.type;
    var data = payload.data;

    if (type === 'practice_log') {
      var sheet = getOrCreateSheet(ss, '自主練記録', ['送信日時', '日付', 'メニュー詳細', '一言日記', 'AIコーチ評価点', 'AIアドバイス要約']);
      var recordsObj = data.records || {};
      var menusArr = data.menus || [];
      var menuDetails = Object.keys(recordsObj).map(function(key) {
        var m = null;
        for (var i = 0; i < menusArr.length; i++) {
          if (menusArr[i].id === key) { m = menusArr[i]; break; }
        }
        return (m ? m.name : key) + ': ' + recordsObj[key] + (m ? m.unit : '');
      }).join(' / ');
      sheet.appendRow([
        payload.timestamp,
        data.date || '',
        menuDetails,
        data.diary || '',
        data.aiFeedback ? data.aiFeedback.score + '点' : '未評価',
        data.aiFeedback ? data.aiFeedback.skill : ''
      ]);
    } else if (type === 'game_result') {
      var sheet = getOrCreateSheet(ss, '試合結果', ['日付', '球場', '対戦相手', '勝敗', '自得点', '相手得点', '打席', '打数', '安打', '二塁打', '三塁打', '本塁打', '打点', '四死球', '三振', '盗塁', '盗塁死', '捕手盗塁刺', '捕手許盗塁', 'メモ']);
      sheet.appendRow([
        data.date, data.location, data.opponent, data.result, data.myScore, data.oppScore,
        data.pa, data.ab, data.hits, data.doubles, data.triples, data.hr, data.rbi,
        data.bb, data.so, data.sb, data.cs, data.catcherCs, data.catcherSbAllowed, data.memo
      ]);
    } else if (type === 'body_log') {
      var sheet = getOrCreateSheet(ss, '体格推移', ['日付', '身長(cm)', '体重(kg)', 'BMI']);
      var bmi = (data.weight / Math.pow(data.height / 100, 2)).toFixed(1);
      sheet.appendRow([data.date, data.height, data.weight, bmi]);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: 'success' })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: err.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#0f172a').setFontColor('#ffffff');
  }
  return sheet;
}`;

  const handleCopyGas = () => {
    navigator.clipboard.writeText(gasScriptCode);
    setCopiedGas(true);
    showToast('GASコードをクリップボードにコピーしました！');
    setTimeout(() => setCopiedGas(false), 3000);
  };

  const handleExportCsv = (target) => {
    let csvContent = '\uFEFF'; // Excel/スプレッドシート文字化け防止BOM
    let filename = 'kaito_baseball_export.csv';

    if (target === 'practice') {
      filename = `海登_自主練記録_${getTodayStr()}.csv`;
      csvContent += '日付,メニュー名,カテゴリー,実績,単位,目標,一言日記\n';
      Object.values(practiceLogs)
        .sort((a, b) => b.date.localeCompare(a.date))
        .forEach((log) => {
          Object.entries(log.records || {}).forEach(([mId, val]) => {
            const m = menus.find((item) => item.id === mId);
            if (m) {
              csvContent += `"${log.date}","${m.name}","${m.category}",${val},"${m.unit}",${m.dailyTarget},"${(log.diary || '').replace(/"/g, '""')}"\n`;
            }
          });
        });
    } else if (target === 'games') {
      filename = `海登_試合成績_${getTodayStr()}.csv`;
      csvContent += '日付,球場,対戦相手,勝敗,自得点,相手得点,打席,打数,安打,二塁打,三塁打,本塁打,打点,得点,四死球,三振,犠打飛,盗塁,盗塁死,捕手盗塁刺,捕手許盗塁,捕逸,メモ\n';
      games.forEach((g) => {
        csvContent += `"${g.date}","${g.location}","${g.opponent}","${g.result}",${g.myScore},${g.oppScore},${g.pa},${g.ab},${g.hits},${g.doubles},${g.triples},${g.hr},${g.rbi},${g.runs},${g.bb},${g.so},${g.sac},${g.sb},${g.cs},${g.catcherCs},${g.catcherSbAllowed},${g.passedBalls || 0},"${(g.memo || '').replace(/"/g, '""')}"\n`;
      });
    } else if (target === 'json_backup') {
      const backup = JSON.stringify({ profile, bodyLogs, menus, weeklySchedule, practiceLogs, games, videoAnalyses }, null, 2);
      const blob = new Blob([backup], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `海登のベースボールラボ_全データバックアップ_${getTodayStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('全データのバックアップJSONをダウンロードしました！');
      return;
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`${filename} をエクスポートしました！`);
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.profile) setProfile(parsed.profile);
        if (parsed.bodyLogs) setBodyLogs(parsed.bodyLogs);
        if (parsed.menus) setMenus(parsed.menus);
        if (parsed.weeklySchedule) setWeeklySchedule(parsed.weeklySchedule);
        if (parsed.practiceLogs) setPracticeLogs(parsed.practiceLogs);
        if (parsed.games) setGames(parsed.games);
        if (parsed.videoAnalyses) setVideoAnalyses(parsed.videoAnalyses);
        showToast('バックアップデータを正常に復元しました！');
      } catch (err) {
        showToast('ファイルの読み込みに失敗しました（JSON形式を選択してください）', 'error');
      }
    };
    reader.readAsText(file);
  };

  // ==========================================
  // 共通コンポーネント: AIコーチ会議結果カード
  // ==========================================
  const AiCoachPanel = ({ feedback, showApplyButton = false }) => {
    if (!feedback) return null;
    return (
      <div className="mt-6 rounded-2xl border-2 border-amber-400/80 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white shadow-xl overflow-hidden">
        {/* ヘッダー */}
        <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-slate-950">
          <div className="flex flex-wrap items-center gap-2 font-black tracking-wide">
            <Award className="w-6 h-6 text-slate-950" />
            <span className="text-base sm:text-lg">4人のプロフェッショナルAIコーチ会議・統合レポート</span>
            {feedback.sourceEngine && (
              <span className="text-[11px] font-extrabold bg-white/80 text-slate-900 px-2.5 py-0.5 rounded-full">
                {feedback.sourceEngine}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 bg-slate-950 text-amber-400 px-3 py-1 rounded-full text-xs sm:text-sm font-black shadow">
            <Sparkles className="w-4 h-4" />
            <span>自己採点：{feedback.score || 100} / 100点</span>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* 100点満点の根拠 */}
          {feedback.scoreReason && (
            <div className="bg-white/10 border border-amber-400/30 rounded-xl p-3.5 text-xs sm:text-sm text-amber-100 leading-relaxed">
              <span className="font-bold text-amber-400 mr-1.5">★ 100点満点回答の根拠：</span>
              {feedback.scoreReason}
            </div>
          )}

          {/* 4名の専門家ディスカッション */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5 flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4" /> 専門家4名の協議サマリー
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(feedback.discussion || []).map((item, idx) => (
                <div key={idx} className="bg-slate-800/80 border border-slate-700 rounded-xl p-3.5">
                  <div className="text-xs font-extrabold text-amber-400 mb-1 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-[11px]">
                      {idx + 1}
                    </span>
                    {item.role}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{item.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4観点の具体的アドバイス */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <div className="bg-blue-900/40 border border-blue-500/40 rounded-xl p-4">
              <div className="flex items-center gap-2 text-sky-300 font-bold text-sm mb-1.5">
                <Zap className="w-4 h-4" /> 【スキル面】技術・戦術アドバイス
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{feedback.skill}</p>
            </div>

            <div className="bg-emerald-900/40 border border-emerald-500/40 rounded-xl p-4">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm mb-1.5">
                <Dumbbell className="w-4 h-4" /> 【フィジカル面】体格・怪我予防
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{feedback.physical}</p>
            </div>

            <div className="bg-purple-900/40 border border-purple-500/40 rounded-xl p-4">
              <div className="flex items-center gap-2 text-purple-300 font-bold text-sm mb-1.5">
                <Brain className="w-4 h-4" /> 【メンタル面】意識・マインドセット
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{feedback.mental}</p>
            </div>

            <div className="bg-amber-900/40 border border-amber-500/40 rounded-xl p-4">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-sm mb-1.5">
                <Utensils className="w-4 h-4" /> 【食事・栄養面】体づくり・リカバリー
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{feedback.nutrition}</p>
            </div>
          </div>

          {showApplyButton && feedback.recommendedWeeklyIds && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={applyRecommendedSchedule}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-black px-5 py-2.5 rounded-xl shadow-lg transition transform active:scale-95 text-sm"
              >
                <CheckCircle2 className="w-5 h-5" />
                AIコーチ推奨の曜日別メニュー表に自動反映する
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ==========================================
  // メインUIレイアウト（スタジアム風ネイビー×ゴールド）
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans pb-24 md:pb-10">
      {/* トースト通知 */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-2xl text-sm font-bold text-white transition-all ${
            toast.type === 'error' ? 'bg-rose-600' : 'bg-emerald-600'
          }`}
        >
          {toast.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* スタジアム風ヒーローヘッダー */}
      <header className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 text-white border-b-4 border-amber-500 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <h1 className="font-black tracking-tight flex flex-col gap-0.5 leading-tight">
                <span className="text-lg sm:text-2xl md:text-[26px] whitespace-nowrap bg-gradient-to-r from-white via-amber-100 to-amber-400 bg-clip-text text-transparent">
                  海登のベースボール・ラボ
                </span>
                <span className="text-xs sm:text-sm font-bold text-amber-400">
                  〜頂点への自主練ログ〜
                </span>
              </h1>
            </div>

            {/* 選手クイックステータスバッジ */}
            <div className="flex flex-wrap items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-3.5 py-2 text-xs">
              <div className="flex items-center gap-1.5 pr-2.5 border-r border-white/20">
                <User className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-white">{profile.name}選手</span>
                <span className="bg-amber-500 text-slate-950 font-black px-1.5 py-0.5 rounded text-[11px]">
                  {grade}（{age}歳）
                </span>
              </div>
              <div className="flex items-center gap-1.5 pr-2.5 border-r border-white/20">
                <Shield className="w-4 h-4 text-sky-400" />
                <span className="text-slate-200 font-semibold">{profile.positions.join('・')}</span>
              </div>
              <div className="flex items-center gap-1.5 pr-2.5 border-r border-white/20">
                <Ruler className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-white">
                  {latestBody.height}cm / {latestBody.weight}kg
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('sheets')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-black transition ${
                  geminiApiKey.trim()
                    ? 'bg-emerald-500/25 border border-emerald-400 text-emerald-300 hover:bg-emerald-500/35'
                    : 'bg-amber-500/20 border border-amber-400/50 text-amber-300 hover:bg-amber-500/30'
                }`}
                title="クリックしてAI・スプレッドシート連携設定を開く"
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>
                  {geminiApiKey.trim() ? `AIコーチ: Geminiリアルタイム稼働中` : 'AIコーチ: ローカル診断モード'}
                </span>
              </button>
            </div>
          </div>

          {/* PC・タブレット用ナビゲーションバー */}
          <nav className="hidden md:flex flex-wrap items-center gap-1.5 mt-4 pt-3 border-t border-white/10">
            {[
              { id: 'daily', label: '今日の自主練・日記', icon: Calendar },
              { id: 'video', label: 'AIフォーム動画解析', icon: Video },
              { id: 'menu', label: 'メニュー設定・曜日表', icon: ClipboardList },
              { id: 'stats', label: '集計レポート（週/月/年）', icon: BarChart3 },
              { id: 'games', label: '試合結果・捕手/打撃成績', icon: Trophy },
              { id: 'profile', label: '選手プロフィール・体格', icon: User },
              { id: 'sheets', label: 'AI・スプレッドシート連携', icon: Link2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition ${
                    active
                      ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 shadow-md'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* メインコンテンツ領域 */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* ==============================================================
            1. 今日の自主練記録 & 一言日記
           ============================================================== */}
        {activeTab === 'daily' && (
          <div className="space-y-6">
            {/* 日付セレクター & 達成率サマリー */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const d = new Date(selectedDate + 'T00:00:00');
                    d.setDate(d.getDate() - 1);
                    setSelectedDate(d.toISOString().split('T')[0]);
                  }}
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                  aria-label="前日"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2">
                  <Calendar className="w-5 h-5 text-blue-900" />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="bg-transparent font-bold text-slate-900 text-sm sm:text-base focus:outline-none"
                  />
                  <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-blue-900 text-white">
                    {DAYS_OF_WEEK.find((d) => d.key === selectedDayKey)?.full}
                  </span>
                </div>
                <button
                  onClick={() => {
                    const d = new Date(selectedDate + 'T00:00:00');
                    d.setDate(d.getDate() + 1);
                    setSelectedDate(d.toISOString().split('T')[0]);
                  }}
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                  aria-label="翌日"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                {selectedDate !== getTodayStr() && (
                  <button
                    onClick={() => setSelectedDate(getTodayStr())}
                    className="text-xs font-bold text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-xl transition"
                  >
                    今日へ戻る
                  </button>
                )}
              </div>

              {/* 達成率バー */}
              <div className="flex-1 max-w-md">
                <div className="flex items-center justify-between text-xs font-bold mb-1">
                  <span className="text-slate-600">本日の自主練メニュー達成率</span>
                  <span className="text-blue-950 text-base font-black">{dailyAchievementRate}%</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-800 via-blue-600 to-amber-500 transition-all duration-500"
                    style={{ width: `${dailyAchievementRate}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 曜日別メニュー実践入力カード */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-500" />
                  <span>{DAYS_OF_WEEK.find((d) => d.key === selectedDayKey)?.full}の自主練メニュー記録</span>
                </h2>
                <button
                  onClick={() => setActiveTab('menu')}
                  className="text-xs font-bold text-blue-800 hover:underline flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" /> 曜日メニューを編集
                </button>
              </div>

              {activeMenusForDay.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                  <p className="text-sm text-slate-600 mb-3">この曜日に設定されている練習メニューがありません。</p>
                  <button
                    onClick={() => setActiveTab('menu')}
                    className="bg-blue-900 text-white text-xs font-bold px-4 py-2 rounded-xl"
                  >
                    メニュー設定・曜日表へ移動
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeMenusForDay.map((m) => {
                    const currentVal = Number(currentLog.records?.[m.id] || 0);
                    const isDone = currentVal >= m.dailyTarget;
                    const step = m.dailyTarget >= 100 ? 10 : m.dailyTarget >= 20 ? 5 : 1;

                    return (
                      <div
                        key={m.id}
                        className={`rounded-xl border-2 p-4 transition ${
                          isDone
                            ? 'border-emerald-500 bg-emerald-50/40'
                            : 'border-slate-200 bg-slate-50/50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-400 mb-1">
                              {m.category}
                            </span>
                            <h3 className="font-bold text-slate-900 text-sm sm:text-base">{m.name}</h3>
                          </div>
                          {isDone && (
                            <span className="flex items-center gap-1 text-xs font-black text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full shrink-0">
                              <CheckCircle2 className="w-4 h-4" /> 達成!
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2 mt-3">
                          <div className="text-xs text-slate-500 font-semibold">
                            目標: <span className="text-slate-900 font-bold">{m.dailyTarget}</span> {m.unit}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleUpdateRecord(m.id, Math.max(0, currentVal - step))}
                              className="w-9 h-9 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 active:scale-95"
                            >
                              -{step}
                            </button>
                            <div className="flex items-center bg-white border border-slate-300 rounded-lg px-2 py-1">
                              <input
                                type="number"
                                min="0"
                                value={currentVal}
                                onChange={(e) => handleUpdateRecord(m.id, e.target.value)}
                                className="w-16 text-right font-black text-base text-blue-950 focus:outline-none"
                              />
                              <span className="text-xs font-bold text-slate-500 ml-1">{m.unit}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleUpdateRecord(m.id, currentVal + step)}
                              className="w-9 h-9 rounded-lg bg-blue-900 text-white font-bold hover:bg-blue-800 active:scale-95"
                            >
                              +{step}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateRecord(m.id, m.dailyTarget)}
                              className="px-2.5 h-9 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black active:scale-95"
                              title="目標回数をワンタップ入力"
                            >
                              目標達成
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 曜日外メニューの追加記録オプション */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500">別のメニューも追加記録：</span>
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      handleUpdateRecord(e.target.value, 0);
                      e.target.value = '';
                    }
                  }}
                  defaultValue=""
                  className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-semibold text-slate-700"
                >
                  <option value="" disabled>＋ 登録済みメニューから選択...</option>
                  {menus
                    .filter((m) => !activeMenusForDay.some((am) => am.id === m.id))
                    .map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}（目標 {m.dailyTarget}{m.unit}）
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* 一言日記 & AIコーチ会議呼び出し */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 mb-3">
                <BookOpen className="w-5 h-5 text-blue-900" />
                <span>今日の一言日記（調子・気づき・課題メモ）</span>
              </h2>
              <textarea
                rows={3}
                value={currentLog.diary || ''}
                onChange={(e) => handleUpdateDiary(e.target.value)}
                placeholder="例：素振りでトップの位置を深くしたらヘッドが走るようになった。捕手のキャッチングもミットが流れず止められた！"
                className="w-full rounded-xl border border-slate-300 p-3.5 text-sm text-slate-900 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none"
              />

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  ※記録と日記を入力してボタンを押すと、4人のAIコーチ陣が協議して100点満点のフィードバックを返します。
                </p>
                <button
                  onClick={handleRunDailyAiCoach}
                  disabled={isAiLoading}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 hover:from-blue-900 hover:to-slate-800 text-amber-400 border-2 border-amber-400 font-black px-6 py-3 rounded-xl shadow-lg transition transform active:scale-95 disabled:opacity-60"
                >
                  {isAiLoading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>4名のAIコーチが緊急ミーティング中...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>記録を保存してAIコーチのコメントをもらう</span>
                    </>
                  )}
                </button>
              </div>

              {/* AIコーチのフィードバック表示 */}
              <AiCoachPanel feedback={currentLog.aiFeedback} />
            </div>
          </div>
        )}

        {/* ==============================================================
            1.5 AIフォーム動画解析（バッティング・捕手送球・スローイング）
           ============================================================== */}
        {activeTab === 'video' && (
          <div className="space-y-6">
            {/* アップロード＆診断リクエストカード */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <Video className="w-5 h-5 text-blue-900" />
                    <span>AIフォーム動画解析（バッティング・捕手送球・スローイング）</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    スマホで撮影した練習動画をアップロードすると、4人のAIコーチ陣がフォームを解析して100点満点の改善指導を行います。
                  </p>
                </div>
                {!geminiApiKey.trim() && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('sheets')}
                    className="text-xs font-black bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition"
                  >
                    <Key className="w-3.5 h-3.5" />
                    <span>映像を直接AIに解析させるにはAPIキーを設定</span>
                  </button>
                )}
              </div>

              {/* カテゴリー選択 */}
              <div className="mb-4">
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  1. 解析するフォームの種類を選択
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    {
                      id: 'バッティングフォーム',
                      desc: '素振り・ティー打撃・フリー打撃のスイング軌道と下半身連動',
                    },
                    {
                      id: '捕手・二塁送球＆ブロッキング',
                      desc: 'キャッチングからの握り替え・ステップワーク・送球フォーム',
                    },
                    {
                      id: 'スローイング・キャッチボール',
                      desc: '肩肘に負担の少ないトップの位置・リリース・体重移動',
                    },
                  ].map((cat) => {
                    const active = videoCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setVideoCategory(cat.id)}
                        className={`text-left p-3.5 rounded-xl border-2 transition ${
                          active
                            ? 'border-blue-900 bg-blue-950 text-white shadow'
                            : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
                        }`}
                      >
                        <div className={`font-black text-sm ${active ? 'text-amber-400' : 'text-slate-900'}`}>
                          {cat.id}
                        </div>
                        <div className={`text-[11px] mt-1 leading-snug ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                          {cat.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 動画ファイル選択エリア */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    2. フォーム動画を選択（目安：5〜12秒・14MB以下のMP4/MOV）
                  </label>
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-blue-900/40 hover:border-blue-900 bg-blue-50/40 hover:bg-blue-50 rounded-2xl p-6 cursor-pointer transition text-center">
                    <Film className="w-9 h-9 text-blue-900 mb-2" />
                    <span className="text-sm font-black text-blue-950">
                      {selectedVideoFile ? selectedVideoFile.name : 'タップして動画ファイルを選択（または撮影）'}
                    </span>
                    <span className="text-[11px] text-slate-500 mt-1">
                      {selectedVideoFile
                        ? `ファイルサイズ: ${(selectedVideoFile.size / (1024 * 1024)).toFixed(2)} MB`
                        : '真横または斜め前からの撮影が最も正確に解析できます'}
                    </span>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoFileChange}
                      className="hidden"
                    />
                  </label>

                  {videoPreviewUrl && (
                    <div className="mt-3 rounded-xl overflow-hidden bg-slate-950 border border-slate-300">
                      <video
                        src={videoPreviewUrl}
                        controls
                        playsInline
                        className="w-full max-h-64 object-contain mx-auto"
                      />
                    </div>
                  )}
                </div>

                {/* 気になっているポイント入力 */}
                <div className="flex flex-col justify-between">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      3. コーチに特に見てほしい点・悩み（任意）
                    </label>
                    <textarea
                      rows={5}
                      value={videoConcern}
                      onChange={(e) => setVideoConcern(e.target.value)}
                      placeholder="例：インパクトでドアスイングになっていないか見てほしいです。／キャッチャーの二塁送球でボールがシュート回転して右に逸れる原因を知りたいです。"
                      className="w-full rounded-xl border border-slate-300 p-3.5 text-sm text-slate-900 focus:ring-2 focus:ring-blue-900 outline-none"
                    />
                    <div className="mt-2 bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px] text-slate-600 space-y-1">
                      <div className="font-bold text-slate-800 flex items-center gap-1">
                        <Target className="w-3.5 h-3.5 text-blue-900" /> 撮影のワンポイントアドバイス
                      </div>
                      <p>・バッティング：ピッチャー側（正面斜め）または背中側真横から1〜2スイング撮影</p>
                      <p>・捕手送球：一塁側または三塁側の真横から、捕球〜ステップ〜リリースまで撮影</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleRunVideoAnalysis}
                    disabled={isAnalyzingVideo}
                    className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 hover:from-blue-900 hover:to-slate-800 text-amber-400 border-2 border-amber-400 font-black py-3.5 px-6 rounded-xl shadow-lg transition transform active:scale-95 disabled:opacity-60"
                  >
                    {isAnalyzingVideo ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        <span>4人のAIコーチが映像フレームを徹底解析中...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 fill-amber-400" />
                        <span>4人のAIコーチにフォーム診断を依頼する</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 最新フォーム診断結果詳細カード */}
              {latestVideoResult && (
                <div className="mt-6 pt-6 border-t-2 border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="bg-blue-950 text-amber-400 text-xs font-black px-3 py-1 rounded-lg">
                        {latestVideoResult.category}
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        解析日時: {latestVideoResult.timestamp}（{latestVideoResult.fileName}）
                      </span>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 font-black text-xs sm:text-sm px-3.5 py-1 rounded-full">
                      現在のフォーム完成度：{latestVideoResult.analysis.formRating || 85} / 100点
                    </div>
                  </div>

                  {/* 良い点・改善ポイント・修正ドリル 3カラム */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
                    <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4">
                      <h4 className="font-black text-emerald-900 text-sm mb-2 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 動画の素晴らしい点
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-800">
                        {(latestVideoResult.analysis.goodPoints || []).map((pt, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-emerald-600 font-black">◎</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-amber-50/80 border border-amber-300 rounded-2xl p-4">
                      <h4 className="font-black text-amber-950 text-sm mb-2 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-amber-600" /> 最優先の改善ポイント
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-800">
                        {(latestVideoResult.analysis.improvementPoints || []).map((pt, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-amber-600 font-black">▲</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-4">
                      <h4 className="font-black text-blue-950 text-sm mb-2 flex items-center gap-1.5">
                        <Dumbbell className="w-4 h-4 text-blue-800" /> 明日からできる修正ドリル
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-800">
                        {(latestVideoResult.analysis.recommendedDrills || []).map((dr, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-blue-800 font-black">★</span>
                            <span>{dr}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* 4人のAIコーチ会議統合レポート */}
                  <AiCoachPanel feedback={latestVideoResult.analysis} />
                </div>
              )}
            </div>

            {/* 過去のフォーム診断履歴一覧 */}
            {videoAnalyses.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
                <h3 className="font-black text-slate-900 text-base mb-3 flex items-center gap-2">
                  <History className="w-5 h-5 text-blue-900" />
                  <span>過去のAIフォーム診断履歴（{videoAnalyses.length}件）</span>
                </h3>
                <div className="space-y-2.5">
                  {videoAnalyses.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50"
                    >
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-black bg-blue-950 text-amber-400 px-2.5 py-0.5 rounded">
                            {item.category}
                          </span>
                          <span className="text-xs font-bold text-slate-500">{item.timestamp}</span>
                          <span className="text-xs font-semibold text-slate-700">({item.fileName})</span>
                        </div>
                        {item.concern && (
                          <p className="text-xs text-slate-600 line-clamp-1">相談：{item.concern}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setLatestVideoResult(item)}
                          className="text-xs font-black bg-blue-900 hover:bg-blue-800 text-white px-3 py-1.5 rounded-lg transition"
                        >
                          診断レポートを表示
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteVideoAnalysis(item.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                          title="履歴を削除"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==============================================================
            2. 自主練メニュー設定 & 曜日別スケジュール作成
           ============================================================== */}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            {/* 新規練習メニュー登録 */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 mb-4">
                <Plus className="w-5 h-5 text-blue-900" />
                <span>自主練メニューの登録・目標設定</span>
              </h2>

              <form onSubmit={handleAddMenu} className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="sm:col-span-5">
                  <label className="block text-xs font-bold text-slate-600 mb-1">練習内容（筋トレ種目など自由に追加）</label>
                  <input
                    type="text"
                    required
                    value={newMenu.name}
                    onChange={(e) => setNewMenu({ ...newMenu, name: e.target.value })}
                    placeholder="例：ベンチプレス 40kg / ハードルジャンプ"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-bold text-slate-600 mb-1">カテゴリー</label>
                  <select
                    value={newMenu.category}
                    onChange={(e) => setNewMenu({ ...newMenu, category: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="打撃">打撃</option>
                    <option value="守備">守備（捕手・野手）</option>
                    <option value="走塁・敏捷">走塁・敏捷</option>
                    <option value="筋トレ">筋トレ</option>
                    <option value="コンディショニング">柔軟・コンディショニング</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">1日の目標数</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newMenu.dailyTarget}
                    onChange={(e) => setNewMenu({ ...newMenu, dailyTarget: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  />
                </div>
                <div className="sm:col-span-2 flex flex-col justify-end">
                  <div className="flex gap-1.5">
                    <select
                      value={newMenu.unit}
                      onChange={(e) => setNewMenu({ ...newMenu, unit: e.target.value })}
                      className="w-16 rounded-lg border border-slate-300 px-2 py-2 text-sm bg-white"
                    >
                      <option value="回">回</option>
                      <option value="本">本</option>
                      <option value="球">球</option>
                      <option value="セット">セット</option>
                      <option value="分">分</option>
                      <option value="m">m</option>
                    </select>
                    <button
                      type="submit"
                      className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm px-3 py-2 rounded-lg transition"
                    >
                      追加
                    </button>
                  </div>
                </div>
              </form>

              {/* 登録済みメニュー一覧（目標回数直接編集可能） */}
              <div className="space-y-2">
                {menus.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-950 text-amber-400">
                        {m.category}
                      </span>
                      <span className="font-bold text-sm text-slate-900">{m.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">1日目標:</span>
                      <input
                        type="number"
                        min="1"
                        value={m.dailyTarget}
                        onChange={(e) => {
                          const val = Math.max(1, Number(e.target.value));
                          setMenus((prev) => prev.map((item) => (item.id === m.id ? { ...item, dailyTarget: val } : item)));
                        }}
                        className="w-16 border border-slate-300 rounded-lg px-2 py-1 text-right text-sm font-bold"
                      />
                      <span className="text-xs font-bold text-slate-600 w-8">{m.unit}</span>
                      <button
                        onClick={() => handleDeleteMenu(m.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition"
                        title="削除"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* AIコーチメニュー診断ボタン */}
              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-black text-slate-900 text-sm sm:text-base">
                    AIコーチ陣によるメニュー診断＆曜日別スケジュール提案
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    海登選手の年齢（{age}歳）・体格（{latestBody.height}cm/{latestBody.weight}kg）・守備位置（{profile.positions.join('・')}）を考慮して最適化します。
                  </p>
                </div>
                <button
                  onClick={handleDiagnoseMenuPlan}
                  disabled={isMenuAiLoading}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-black px-5 py-3 rounded-xl shadow-md transition active:scale-95 shrink-0"
                >
                  {isMenuAiLoading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>4名のAIコーチが緊急ミーティング中...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>AIコーチ会議を開く（メニュー診断・曜日提案）</span>
                    </>
                  )}
                </button>
              </div>

              <AiCoachPanel feedback={menuAiDiagnosis} showApplyButton={true} />
            </div>

            {/* 曜日別練習スケジュールマトリクス */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 overflow-x-auto">
              <div className="mb-4">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-900" />
                  <span>曜日別・自主練スケジュール表（チェックでカスタマイズ）</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  ここで設定した曜日ごとのメニューが、「今日の自主練・日記」画面に自動で表示されます。
                </p>
              </div>

              <table className="w-full min-w-[640px] border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="text-left p-3 rounded-tl-xl font-bold">練習メニュー</th>
                    {DAYS_OF_WEEK.map((d, i) => (
                      <th
                        key={d.key}
                        className={`p-3 text-center font-black w-14 ${
                          i === DAYS_OF_WEEK.length - 1 ? 'rounded-tr-xl' : ''
                        } ${d.key === 'sat' ? 'text-sky-300' : d.key === 'sun' ? 'text-rose-300' : ''}`}
                      >
                        {d.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {menus.map((m) => (
                    <tr key={m.id} className="border-b border-slate-200 hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-800">
                        <div>{m.name}</div>
                        <div className="text-[11px] text-slate-500">
                          目標: {m.dailyTarget}{m.unit}
                        </div>
                      </td>
                      {DAYS_OF_WEEK.map((d) => {
                        const checked = (weeklySchedule[d.key] || []).includes(m.id);
                        return (
                          <td key={d.key} className="p-2 text-center">
                            <button
                              type="button"
                              onClick={() => toggleDayMenu(d.key, m.id)}
                              className={`w-9 h-9 rounded-xl font-black transition inline-flex items-center justify-center ${
                                checked
                                  ? 'bg-blue-900 text-amber-400 shadow-sm'
                                  : 'bg-slate-100 text-slate-300 hover:bg-slate-200'
                              }`}
                            >
                              {checked ? <Check className="w-5 h-5" /> : '・'}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ==============================================================
            3. 集計ダッシュボード（週・月・年・累計）
           ============================================================== */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            {/* 期間切り替えヘッダー */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-900" />
                  <span>自主練・積み上げ集計ダッシュボード</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  期間を切り替えて、素振りや筋トレなどの累計努力量を可視化します。
                </p>
              </div>

              <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                {[
                  { id: 'week', label: '今週' },
                  { id: 'month', label: '今月' },
                  { id: 'year', label: '今年' },
                  { id: 'all', label: '累計（全期間）' },
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSummaryPeriod(p.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-black transition ${
                      summaryPeriod === p.id
                        ? 'bg-blue-950 text-amber-400 shadow'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* サマリーカード群 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-950 to-slate-900 text-white rounded-2xl p-5 shadow-md border border-blue-800">
                <div className="text-xs font-bold text-amber-400 mb-1">練習実施日数</div>
                <div className="text-3xl font-black">
                  {aggregatedPracticeStats.activeDays} <span className="text-base font-bold text-slate-300">日</span>
                </div>
                <div className="text-xs text-slate-400 mt-2">継続は最大の才能なり！</div>
              </div>

              {aggregatedPracticeStats.items.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {item.category}
                      </span>
                      <span className="text-xs font-bold text-slate-400">実施 {item.daysDone}日</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm line-clamp-1">{item.name}</h3>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <div className="text-2xl sm:text-3xl font-black text-blue-950">
                      {item.total.toLocaleString()}
                      <span className="text-sm font-bold text-slate-500 ml-1">{item.unit}</span>
                    </div>
                    <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      1日目標 {item.dailyTarget}{item.unit}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 直近14日間の推移グラフ */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <h3 className="font-black text-slate-900 text-base mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-900" />
                <span>直近14日間の自主練ボリューム推移</span>
              </h3>
              <PracticeVolumeSvgChart data={recentChartData} />
            </div>
          </div>
        )}

        {/* ==============================================================
            4. 試合結果記録 & 成績自動計算（捕手・打撃特化 / 投手なし）
           ============================================================== */}
        {activeTab === 'games' && (
          <div className="space-y-6">
            {/* ヘッダー & 期間フィルター & 新規試合入力ボタン */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <span>試合結果＆個人成績トラッカー（打撃・走塁・捕手守備）</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  打率・OPS・盗塁成功率・捕手の盗塁阻止率をリアルタイムで自動計算します。
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                  {[
                    { id: 'all', label: '通算' },
                    { id: 'year', label: '今年' },
                    { id: 'month', label: '今月' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setGamePeriodFilter(f.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black transition ${
                        gamePeriodFilter === f.id ? 'bg-blue-950 text-amber-400' : 'text-slate-600'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowGameForm(!showGameForm)}
                  className="flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-black text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow transition"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showGameForm ? '入力フォームを閉じる' : '試合結果を入力する'}</span>
                </button>
              </div>
            </div>

            {/* 試合結果入力フォーム */}
            {showGameForm && (
              <form onSubmit={handleAddGame} className="bg-white rounded-2xl shadow-md border-2 border-blue-900 p-5 space-y-5">
                <h3 className="font-black text-blue-950 text-base border-b border-slate-200 pb-2">
                  新規試合スコア・成績登録
                </h3>

                {/* 基本情報 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">試合日</label>
                    <input
                      type="date"
                      required
                      value={newGame.date}
                      onChange={(e) => setNewGame({ ...newGame, date: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">場所（球場名）</label>
                    <input
                      type="text"
                      value={newGame.location}
                      onChange={(e) => setNewGame({ ...newGame, location: e.target.value })}
                      placeholder="例：福知山市営球場"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">対戦相手 *</label>
                    <input
                      type="text"
                      required
                      value={newGame.opponent}
                      onChange={(e) => setNewGame({ ...newGame, opponent: e.target.value })}
                      placeholder="例：〇〇中学野球部"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">勝敗</label>
                    <select
                      value={newGame.result}
                      onChange={(e) => setNewGame({ ...newGame, result: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
                    >
                      <option value="勝">勝ち（WIN）</option>
                      <option value="敗">負け（LOSE）</option>
                      <option value="分">引き分け（DRAW）</option>
                    </select>
                  </div>
                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-slate-600 mb-1">自得点</label>
                      <input
                        type="number"
                        min="0"
                        value={newGame.myScore}
                        onChange={(e) => setNewGame({ ...newGame, myScore: Number(e.target.value) })}
                        className="w-full rounded-lg border border-slate-300 px-2 py-2 text-sm text-center font-bold"
                      />
                    </div>
                    <span className="pb-2 font-black text-slate-400">-</span>
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-slate-600 mb-1">相手得点</label>
                      <input
                        type="number"
                        min="0"
                        value={newGame.oppScore}
                        onChange={(e) => setNewGame({ ...newGame, oppScore: Number(e.target.value) })}
                        className="w-full rounded-lg border border-slate-300 px-2 py-2 text-sm text-center font-bold"
                      />
                    </div>
                  </div>
                </div>

                {/* 打撃・走塁成績 */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div className="text-xs font-black text-blue-950 mb-3">■ 打撃・走塁成績</div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-11 gap-2.5">
                    {[
                      { key: 'pa', label: '打席' },
                      { key: 'ab', label: '打数' },
                      { key: 'hits', label: '安打計' },
                      { key: 'doubles', label: '二塁打' },
                      { key: 'triples', label: '三塁打' },
                      { key: 'hr', label: '本塁打' },
                      { key: 'rbi', label: '打点' },
                      { key: 'runs', label: '得点' },
                      { key: 'bb', label: '四死球' },
                      { key: 'so', label: '三振' },
                      { key: 'sac', label: '犠打飛' },
                      { key: 'sb', label: '盗塁成功' },
                      { key: 'cs', label: '盗塁死' },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">{field.label}</label>
                        <input
                          type="number"
                          min="0"
                          value={newGame[field.key]}
                          onChange={(e) => setNewGame({ ...newGame, [field.key]: Number(e.target.value) })}
                          className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-sm text-center font-bold bg-white"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* 捕手守備成績（投手欄なし・盗塁阻止特化） */}
                <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-300">
                  <div className="text-xs font-black text-amber-900 mb-3 flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-amber-600" />
                    <span>■ 捕手守備成績（キャッチャー専用スタッツ）</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">盗塁刺（アウトにした数）</label>
                      <input
                        type="number"
                        min="0"
                        value={newGame.catcherCs}
                        onChange={(e) => setNewGame({ ...newGame, catcherCs: Number(e.target.value) })}
                        className="w-full rounded-lg border border-amber-400 px-3 py-2 text-sm text-center font-black bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">許盗塁（セーフにされた数）</label>
                      <input
                        type="number"
                        min="0"
                        value={newGame.catcherSbAllowed}
                        onChange={(e) => setNewGame({ ...newGame, catcherSbAllowed: Number(e.target.value) })}
                        className="w-full rounded-lg border border-amber-400 px-3 py-2 text-sm text-center font-black bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">捕逸（パスボール）</label>
                      <input
                        type="number"
                        min="0"
                        value={newGame.passedBalls}
                        onChange={(e) => setNewGame({ ...newGame, passedBalls: Number(e.target.value) })}
                        className="w-full rounded-lg border border-amber-400 px-3 py-2 text-sm text-center font-black bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">試合振り返りメモ・リードの反省</label>
                  <input
                    type="text"
                    value={newGame.memo}
                    onChange={(e) => setNewGame({ ...newGame, memo: e.target.value })}
                    placeholder="例：初球の入り方と二塁送球のステップが良かった！"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowGameForm(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-200 text-slate-700 font-bold text-sm"
                  >
                    キャンセル
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-blue-950 text-amber-400 font-black text-sm shadow-lg"
                  >
                    試合成績を保存する
                  </button>
                </div>
              </form>
            )}

            {/* 自動計算スタッツダッシュボード */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-4 border border-blue-800 shadow">
                <div className="text-[11px] font-bold text-amber-400">打率 (AVG)</div>
                <div className="text-2xl sm:text-3xl font-black mt-1">{formatRate(gameStats.avg)}</div>
                <div className="text-[11px] text-slate-300 mt-1">
                  {gameStats.ab}打数 {gameStats.hits}安打
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-4 border border-blue-800 shadow">
                <div className="text-[11px] font-bold text-amber-400">OPS（出塁+長打）</div>
                <div className="text-2xl sm:text-3xl font-black mt-1">{formatRate(gameStats.ops)}</div>
                <div className="text-[11px] text-slate-300 mt-1">
                  出塁{formatRate(gameStats.obp)} / 長打{formatRate(gameStats.slg)}
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-500 to-yellow-600 text-slate-950 rounded-2xl p-4 shadow border border-amber-300">
                <div className="text-[11px] font-black flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" /> 捕手・盗塁阻止率
                </div>
                <div className="text-2xl sm:text-3xl font-black mt-1">
                  {formatRate(gameStats.caughtStealingPct)}
                </div>
                <div className="text-[11px] font-bold text-slate-900 mt-1">
                  盗塁刺 {gameStats.catcherCs} / 企図 {gameStats.catcherAttempts}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500">本塁打 / 打点</div>
                <div className="text-2xl font-black text-slate-900 mt-1">
                  {gameStats.hr}<span className="text-xs font-bold ml-0.5">本</span> / {gameStats.rbi}<span className="text-xs font-bold ml-0.5">点</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  二塁打{gameStats.doubles}・三塁打{gameStats.triples}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500">盗塁 / 成功率</div>
                <div className="text-2xl font-black text-slate-900 mt-1">
                  {gameStats.sb}<span className="text-xs font-bold ml-0.5">盗塁</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  成功率 {gameStats.sbRate.toFixed(1)}%（盗塁死{gameStats.cs}）
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="text-[11px] font-bold text-slate-500">チーム戦績</div>
                <div className="text-xl font-black text-slate-900 mt-1">
                  {gameStats.wins}勝 {gameStats.losses}敗 {gameStats.draws}分
                </div>
                <div className="text-[11px] text-slate-500 mt-1">全 {gameStats.games} 試合出場</div>
              </div>
            </div>

            {/* 試合履歴リスト */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <h3 className="font-black text-slate-900 text-base mb-4">試合結果一覧（{filteredGames.length}試合）</h3>
              {filteredGames.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-6">該当期間の試合記録がありません。</p>
              ) : (
                <div className="space-y-3">
                  {filteredGames.map((g) => {
                    const att = Number(g.catcherCs || 0) + Number(g.catcherSbAllowed || 0);
                    return (
                      <div
                        key={g.id}
                        className="rounded-xl border border-slate-200 p-4 hover:bg-slate-50 transition flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-xs font-black px-2.5 py-0.5 rounded-md ${
                                g.result === '勝'
                                  ? 'bg-emerald-600 text-white'
                                  : g.result === '敗'
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-slate-500 text-white'
                              }`}
                            >
                              {g.result} {g.myScore} - {g.oppScore}
                            </span>
                            <span className="text-xs font-bold text-slate-500">{g.date}</span>
                            <span className="font-black text-slate-900 text-sm sm:text-base">
                              vs {g.opponent}
                            </span>
                            {g.location && (
                              <span className="text-xs text-slate-500">@{g.location}</span>
                            )}
                          </div>
                          {g.memo && <p className="text-xs text-slate-600">「{g.memo}」</p>}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="bg-blue-50 text-blue-950 font-bold px-2.5 py-1 rounded-lg border border-blue-200">
                            打撃：{g.ab}打数{g.hits}安打 {g.hr > 0 ? `${g.hr}本塁打 ` : ''}{g.rbi}打点 {g.sb > 0 ? `${g.sb}盗塁` : ''}
                          </span>
                          <span className="bg-amber-50 text-amber-950 font-bold px-2.5 py-1 rounded-lg border border-amber-300">
                            捕手：盗塁刺 {g.catcherCs} / 許盗塁 {g.catcherSbAllowed}（阻止 {att > 0 ? `${Math.round((g.catcherCs / att) * 100)}%` : '-'}）
                          </span>
                          <button
                            onClick={() => handleDeleteGame(g.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                            title="試合記録を削除"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==============================================================
            5. 選手プロフィール・体格記録（生年月日・守備・身長体重推移）
           ============================================================== */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            {/* 基本プロフィール・複数守備選択 */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-blue-900" />
                <span>選手プロフィール＆守備位置設定（投手なし・複数選択対応）</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">選手名</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">生年月日（年齢・学年自動計算）</label>
                  <input
                    type="date"
                    value={profile.birthDate}
                    onChange={(e) => setProfile({ ...profile, birthDate: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-bold text-slate-900"
                  />
                </div>
                <div className="bg-blue-950 text-white rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-amber-400 font-bold">現在の年齢・学年目安</div>
                    <div className="text-lg font-black">
                      満 {age} 歳 / {grade}
                    </div>
                  </div>
                  <Award className="w-8 h-8 text-amber-400" />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-600 mb-2">
                  守備位置（複数選択可・練習メニューやAIコーチの指導内容に反映されます）
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {POSITIONS.map((pos) => {
                    const selected = profile.positions.includes(pos.id);
                    return (
                      <button
                        key={pos.id}
                        type="button"
                        onClick={() => togglePosition(pos.id)}
                        className={`flex items-center justify-between px-3.5 py-3 rounded-xl border-2 text-sm font-bold transition ${
                          selected
                            ? 'border-blue-900 bg-blue-950 text-amber-400 shadow-sm'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <span>{pos.label}</span>
                        {selected && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">今シーズンの目標宣言</label>
                <input
                  type="text"
                  value={profile.targetGoal}
                  onChange={(e) => setProfile({ ...profile, targetGoal: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-slate-900"
                />
              </div>
            </div>

            {/* 身長・体重記録 & 成長曲線グラフ */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-emerald-600" />
                  <span>身長・体重の成長ログ（BMI：{bmi}）</span>
                </h2>
                <span className="text-xs font-bold text-slate-500">
                  ※体格データはAIコーチの筋トレ負荷・栄養指導に連動します
                </span>
              </div>

              <form onSubmit={handleAddBodyLog} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">測定日</label>
                  <input
                    type="date"
                    required
                    value={newBody.date}
                    onChange={(e) => setNewBody({ ...newBody, date: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">身長 (cm)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={newBody.height}
                    onChange={(e) => setNewBody({ ...newBody, height: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">体重 (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={newBody.weight}
                    onChange={(e) => setNewBody({ ...newBody, weight: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white font-bold"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm py-2.5 rounded-lg transition"
                  >
                    体格を記録する
                  </button>
                </div>
              </form>

              <div className="w-full">
                <BodyGrowthSvgChart data={bodyLogs} />
              </div>
            </div>
          </div>
        )}

        {/* ==============================================================
            6. AIエンジン（Gemini API）＆ Googleスプレッドシート連携
           ============================================================== */}
        {activeTab === 'sheets' && (
          <div className="space-y-6">
            {/* Gemini API リアルタイムAIコーチ設定カード */}
            <div className="bg-white rounded-2xl shadow-sm border-2 border-amber-400/80 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Key className="w-5 h-5 text-amber-500" />
                  <span>リアルタイムAIコーチ設定（Google Gemini API連携）</span>
                </h2>
                <span
                  className={`text-xs font-black px-3 py-1 rounded-full ${
                    geminiApiKey.trim()
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-slate-100 text-slate-600 border border-slate-300'
                  }`}
                >
                  {geminiApiKey.trim() ? `● Geminiリアルタイム稼働中 (${geminiModel})` : '○ ローカル診断モード（APIキー未設定）'}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                Google AI Studioで取得したGemini APIキーを入力すると、大槻 海登選手の年齢・体格・守備位置・試合成績・日記の内容をもとに、毎回4名のAIコーチがリアルタイムで会議を行いオーダーメイドの助言と曜日メニューを生成します（キーはこのブラウザ内にのみ安全に保存されます）。
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-4">
                <div className="lg:col-span-6">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Gemini APIキー</label>
                  <div className="relative flex items-center">
                    <input
                      type={showApiKey ? 'text' : 'password'}
                      value={geminiApiKey}
                      onChange={(e) => setGeminiApiKey(e.target.value)}
                      placeholder="AIzaSy..."
                      className="w-full rounded-xl border border-slate-300 pl-3.5 pr-10 py-2.5 text-sm font-mono bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-900 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="absolute right-3 text-slate-400 hover:text-slate-700"
                      title={showApiKey ? 'APIキーを隠す' : 'APIキーを表示'}
                    >
                      {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <label className="block text-xs font-bold text-slate-700 mb-1">使用AIモデル</label>
                  <select
                    value={geminiModel}
                    onChange={(e) => setGeminiModel(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold bg-white"
                  >
                    <option value="gemini-2.5-flash">gemini-2.5-flash（高速・標準）</option>
                    <option value="gemini-2.5-pro">gemini-2.5-pro（高精度・深い分析）</option>
                    <option value="gemini-2.0-flash">gemini-2.0-flash</option>
                  </select>
                </div>

                <div className="lg:col-span-3 flex items-end gap-2">
                  <button
                    type="button"
                    onClick={handleTestGeminiConnection}
                    disabled={isTestingApi}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-blue-950 hover:bg-blue-900 text-amber-400 font-black text-xs sm:text-sm py-2.5 px-3 rounded-xl shadow transition disabled:opacity-60"
                  >
                    {isTestingApi ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    <span>接続テスト</span>
                  </button>
                  {geminiApiKey && (
                    <button
                      type="button"
                      onClick={() => {
                        setGeminiApiKey('');
                        showToast('Gemini APIキーを削除し、ローカル診断モードに戻しました');
                      }}
                      className="px-3 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200"
                    >
                      削除
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* GASウェブアプリ自動同期設定 */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 mb-2">
                <Link2 className="w-5 h-5 text-emerald-600" />
                <span>Googleスプレッドシート自動連携（Google Apps Script）</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                Googleスプレッドシートに以下のスクリプトを設定してウェブアプリURLを登録すると、自主練記録・AIコーチコメント・試合結果・体格記録が自動でスプレッドシートのシートに追記されます。
              </p>

              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Google Apps Script ウェブアプリURL（任意・空欄でもブラウザ内に自動保存されます）
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    value={gasUrl}
                    onChange={(e) => setGasUrl(e.target.value)}
                    placeholder="https://script.google.com/macros/s/xxxxx/exec"
                    className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => showToast('Googleスプレッドシート連携URLを保存しました！')}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm px-5 py-2.5 rounded-xl transition"
                  >
                    URLを保存
                  </button>
                </div>
              </div>

              {/* GASコードコピー欄 */}
              <div className="bg-slate-900 rounded-xl p-4 text-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-amber-400">
                    スプレッドシート側「Apps Script」貼り付け用コード
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyGas}
                    className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-3 py-1.5 rounded-lg transition"
                  >
                    {copiedGas ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedGas ? 'コピー完了！' : 'GASコードをコピー'}</span>
                  </button>
                </div>
                <pre className="text-[11px] font-mono overflow-x-auto max-h-60 text-slate-300 leading-relaxed">
                  {gasScriptCode}
                </pre>
              </div>
            </div>

            {/* CSVエクスポート & JSONバックアップ復元 */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 mb-4">
                <Download className="w-5 h-5 text-blue-900" />
                <span>CSVダウンロード（スプレッドシート・Excel用）＆データ復元</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <button
                  onClick={() => handleExportCsv('practice')}
                  className="flex items-center justify-center gap-2 bg-blue-950 hover:bg-blue-900 text-white font-bold text-sm py-3.5 px-4 rounded-xl shadow transition"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>自主練記録をCSV出力</span>
                </button>
                <button
                  onClick={() => handleExportCsv('games')}
                  className="flex items-center justify-center gap-2 bg-blue-950 hover:bg-blue-900 text-white font-bold text-sm py-3.5 px-4 rounded-xl shadow transition"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>試合成績をCSV出力</span>
                </button>
                <button
                  onClick={() => handleExportCsv('json_backup')}
                  className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-sm py-3.5 px-4 rounded-xl shadow transition"
                >
                  <Download className="w-4 h-4" />
                  <span>全データJSONバックアップ</span>
                </button>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-600">
                  バックアップしたJSONファイルからデータを復元する場合：
                </div>
                <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition">
                  <Upload className="w-4 h-4" />
                  <span>JSONバックアップを読み込む</span>
                  <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
                </label>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* スマホ用ボトムナビゲーションバー */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-slate-950 text-white border-t border-amber-500/40 z-40 px-1 py-1.5 shadow-2xl">
        <div className="grid grid-cols-7 gap-0.5">
          {[
            { id: 'daily', label: '記録', icon: Calendar },
            { id: 'video', label: '動画診断', icon: Video },
            { id: 'menu', label: 'メニュー', icon: ClipboardList },
            { id: 'stats', label: '集計', icon: BarChart3 },
            { id: 'games', label: '試合', icon: Trophy },
            { id: 'profile', label: '選手', icon: User },
            { id: 'sheets', label: '連携', icon: Link2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-bold transition ${
                  active ? 'bg-amber-400 text-slate-950' : 'text-slate-300'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
