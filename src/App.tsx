import React, { useState } from 'react';
import {
  LayoutGrid,
  SearchCheck,
  BookOpenCheck,
  FileBadge,
  Sparkles,
  Printer,
  ExternalLink,
  GraduationCap
} from 'lucide-react';
import { DEPARTMENTS_ALIGNMENT_DATA } from './data/yduCurriculumData';
import { CampusMapOverview } from './components/CampusMapOverview';
import { Dept104Explorer } from './components/Dept104Explorer';
import { CurriculumPathwayView } from './components/CurriculumPathwayView';
import { ResumeSimulatorAndMatrix } from './components/ResumeSimulatorAndMatrix';

type ViewKey = 'map' | 'explorer' | 'curriculum' | 'simulator';

export function App() {
  const [activeView, setActiveView] = useState<ViewKey>('map');
  const [selectedDeptId, setSelectedDeptId] = useState<string>(
    DEPARTMENTS_ALIGNMENT_DATA[0].id
  );

  const handleSelectDeptAndJump = (deptId: string) => {
    setSelectedDeptId(deptId);
    setActiveView('explorer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { key: ViewKey; title: string; sub: string; icon: React.ReactNode }[] = [
    {
      key: 'map',
      title: '全校三院十系 ＆ 通識總覽地圖',
      sub: '教學單位架構 × 職能落差補齊圖表',
      icon: <LayoutGrid className="w-4 h-4" />
    },
    {
      key: 'explorer',
      title: '系所對接 104 隱藏條件拆解器',
      sub: '11 單位逐系雷達 × 工具鏈 × 104 語法',
      icon: <SearchCheck className="w-4 h-4" />
    },
    {
      key: 'curriculum',
      title: '四年一貫課程 AI 改造與專題設計',
      sub: '原課升級對照 × 104 可驗證交付物',
      icon: <BookOpenCheck className="w-4 h-4" />
    },
    {
      key: 'simulator',
      title: '畢業生 104 履歷模擬 ＆ 校務治理總表',
      sub: '量化實績範本生成 × 雙證照規劃矩陣',
      icon: <FileBadge className="w-4 h-4" />
    }
  ];

  const topStats = [
    { label: '涵蓋教學單位', value: '3 院 10 系 ＋ 通識', sub: '共 11 個教學單位全數對齊', color: 'text-cyan-300' },
    { label: '特殊學制深度適配', value: '新南向 ＋ 營區碩專', sub: '雙語 AI 賦能 ＆ 內網零外洩部署', color: 'text-pink-300' },
    { label: '對接 104 製程與行銷成長', value: '+165% ~ 36.4%', sub: '精準命中高增幅與高 AI 滲透職缺', color: 'text-emerald-300' },
    { label: '既有課程升級實作數', value: '33 門核心課 ＋ 11 專題', sub: '每門皆定義 104 履歷可驗證交付物', color: 'text-amber-300' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Hero Header */}
      <header className="border-b border-slate-800 bg-gradient-to-b from-cyan-950/40 via-slate-950 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="space-y-2 max-w-4xl">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-cyan-500/15 border border-cyan-500/30 px-3.5 py-1 text-xs font-semibold text-cyan-300">
                <GraduationCap className="w-4 h-4" />
                畢業生就業競爭力 ＆ 校務研究（IR）課程職能對齊獨立儀表板
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                三大院十系暨通識教育中心
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-amber-300 to-pink-400 mt-1">
                  「畢業生對接 104 職缺隱藏條件」課程 AI 職能對齊平台
                </span>
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                針對<span className="text-cyan-300 font-semibold">科技創新學院（資管、物聯網、智慧機電）</span>、<span className="text-amber-300 font-semibold">人文管理學院（幼保、社工、行銷流通）</span>、<span className="text-pink-300 font-semibold">休閒創意學院（觀光休閒、休閒運動、餐旅經營、時尚造型）</span>及<span className="text-purple-300 font-semibold">通識教育中心</span>，逐系拆解 104 人力銀行目標職缺內文之生成式 AI 要求，提供不改動學分結構即可落地的課程升級、雙證照與求職作品集藍圖。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print shrink-0">
              <a
                href="https://tw-genai-workforce-dashboard.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/35 px-3.5 py-2 text-xs font-semibold text-indigo-200 transition-colors"
              >
                全國職場 AI 大盤總論儀表板
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-cyan-400" />
                列印 ／ 匯出報告
              </button>
            </div>
          </div>

          {/* 4 Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
            {topStats.map((st, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-slate-900/85 border border-slate-800 p-3.5"
              >
                <div className="text-xs text-slate-400">{st.label}</div>
                <div className={`text-xl font-extrabold font-mono mt-0.5 ${st.color}`}>
                  {st.value}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">{st.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {navItems.map((nav) => {
              const isActive = activeView === nav.key;
              return (
                <button
                  key={nav.key}
                  onClick={() => setActiveView(nav.key)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/25 ring-1 ring-cyan-400'
                      : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <div
                    className={`p-1.5 rounded-lg shrink-0 ${
                      isActive ? 'bg-white/15 text-white' : 'bg-slate-800 text-cyan-400'
                    }`}
                  >
                    {nav.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold truncate">{nav.title}</div>
                    <div
                      className={`text-[10px] truncate hidden sm:block ${
                        isActive ? 'text-cyan-100' : 'text-slate-400'
                      }`}
                    >
                      {nav.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === 'map' && (
          <CampusMapOverview onSelectDept={handleSelectDeptAndJump} />
        )}
        {activeView === 'explorer' && (
          <Dept104Explorer
            selectedDeptId={selectedDeptId}
            onSelectDept={setSelectedDeptId}
          />
        )}
        {activeView === 'curriculum' && (
          <CurriculumPathwayView
            selectedDeptId={selectedDeptId}
            onSelectDept={setSelectedDeptId}
          />
        )}
        {activeView === 'simulator' && (
          <ResumeSimulatorAndMatrix
            selectedDeptId={selectedDeptId}
            onSelectDept={setSelectedDeptId}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              系所課程 AI 職能對齊 104 職缺條件分析平台｜涵蓋科技創新學院、人文管理學院、休閒創意學院與通識教育中心（11 教學單位）
            </span>
          </div>
          <div className="text-slate-500">
            Curriculum-to-104 Generative AI Competency Alignment Dashboard
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
