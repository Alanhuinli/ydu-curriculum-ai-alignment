import React, { useState, useMemo } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';
import {
  Search,
  Copy,
  Check,
  ExternalLink,
  Briefcase,
  Wrench,
  ShieldAlert,
  Sparkles,
  Award,
  Layers
} from 'lucide-react';
import {
  COLLEGES_META,
  DEPARTMENTS_ALIGNMENT_DATA,
  CollegeId
} from '../data/yduCurriculumData';

interface Props {
  selectedDeptId: string;
  onSelectDept: (id: string) => void;
}

export const Dept104Explorer: React.FC<Props> = ({ selectedDeptId, onSelectDept }) => {
  const [collegeFilter, setCollegeFilter] = useState<CollegeId | 'all'>('all');
  const [keyword, setKeyword] = useState<string>('');
  const [copiedQuery, setCopiedQuery] = useState<boolean>(false);

  const filteredDepts = useMemo(() => {
    return DEPARTMENTS_ALIGNMENT_DATA.filter((d) => {
      const matchCollege = collegeFilter === 'all' || d.collegeId === collegeFilter;
      const q = keyword.trim().toLowerCase();
      if (!q) return matchCollege;
      const hay = [
        d.deptName,
        d.collegeName,
        ...d.programs,
        ...d.target104Roles,
        ...d.hidden104JdClauses.map((c) => c.clause),
        ...d.coreToolsMustLearn.map((t) => `${t.name} ${t.usage}`),
        ...d.bonusToolsHighPay.map((t) => `${t.name} ${t.usage}`),
        ...d.certificationsAndRedLines.recommendedCerts
      ]
        .join(' ')
        .toLowerCase();
      return matchCollege && hay.includes(q);
    });
  }, [collegeFilter, keyword]);

  const activeDept =
    filteredDepts.find((d) => d.id === selectedDeptId) ||
    filteredDepts[0] ||
    DEPARTMENTS_ALIGNMENT_DATA[0];

  const handleCopy104Query = () => {
    navigator.clipboard.writeText(activeDept.search104BooleanQuery);
    setCopiedQuery(true);
    setTimeout(() => setCopiedQuery(false), 2000);
  };

  const url104 = `https://www.104.com.tw/jobs/search/?keyword=${encodeURIComponent(
    activeDept.target104Roles[0].split('／')[0] + ' AI'
  )}`;

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/85 p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCollegeFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                collegeFilter === 'all'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              全校單位 (11)
            </button>
            {COLLEGES_META.map((c) => (
              <button
                key={c.id}
                onClick={() => setCollegeFilter(c.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  collegeFilter === c.id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {c.name} ({c.unitCount})
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜尋系所、104 職缺、工具或證照（如 Canva、iPAS、新南向...）"
              className="w-full rounded-xl bg-slate-950 border border-slate-700 pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Dept Selector Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {DEPARTMENTS_ALIGNMENT_DATA.map((dept) => {
            const matched = filteredDepts.some((f) => f.id === dept.id);
            const isSelected = dept.id === activeDept.id;
            return (
              <button
                key={dept.id}
                disabled={!matched}
                onClick={() => onSelectDept(dept.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  !matched
                    ? 'opacity-25 bg-slate-950 border-slate-800 cursor-not-allowed'
                    : isSelected
                    ? 'bg-cyan-600/25 border-cyan-400 text-white ring-1 ring-cyan-400/50 shadow'
                    : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                {dept.deptName.replace('（全校共同 AI 素養樞紐）', '')}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Department Deep-Dive Card */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl space-y-6">
        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {activeDept.collegeName}
              </span>
              <span className="text-xs font-semibold px-3 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {activeDept.salaryOrDemandHighlight}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {activeDept.deptName}
            </h2>
            <div className="flex flex-wrap gap-2 pt-1">
              {activeDept.programs.map((p, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-slate-950 border border-slate-800 text-slate-300 px-3 py-1 rounded-lg"
                >
                  {p}
                </span>
              ))}
            </div>
            {activeDept.specialProgramNote && (
              <div className="mt-2 rounded-xl bg-amber-500/10 border border-amber-500/30 p-3 text-xs text-amber-200 leading-relaxed flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{activeDept.specialProgramNote}</span>
              </div>
            )}
          </div>

          {/* 104 Target Roles Box */}
          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-4 xl:w-96 shrink-0">
            <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 mb-2">
              <Briefcase className="w-4 h-4" />
              畢業生對接 104 主力職缺（一般職稱）：
            </div>
            <ul className="space-y-1.5 text-xs text-slate-200">
              {activeDept.target104Roles.map((r, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 104 Boolean Search Copy Bar */}
        <div className="rounded-xl bg-slate-950 border border-cyan-500/30 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-bold text-cyan-300 mb-1">
              該系畢業生專屬「104 職缺內文隱藏 AI 條件」檢索組合語法：
            </div>
            <code className="text-xs text-slate-200 font-mono break-all">
              {activeDept.search104BooleanQuery}
            </code>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleCopy104Query}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 cursor-pointer"
            >
              {copiedQuery ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  已複製語法
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-cyan-400" />
                  複製搜尋語法
                </>
              )}
            </button>
            <a
              href={url104}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-white transition-colors"
            >
              前往 104 實測職缺
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Grid: 104 Hidden JD Clauses + 3-Layer Gap Radar */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 cols: Hidden JD Clauses & Tool Stacks */}
          <div className="xl:col-span-7 space-y-4">
            <div className="rounded-xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                104 人力銀行該類職缺「內文三大隱藏欄位」真實條件拆解
              </h3>
              <div className="space-y-2.5">
                {activeDept.hidden104JdClauses.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg bg-slate-900/90 border border-slate-800 p-3"
                  >
                    <span
                      className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded mb-1 ${
                        item.field === '工作內容'
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : item.field === '擅長工具'
                          ? 'bg-violet-500/20 text-violet-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      【{item.field}】
                    </span>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {item.clause}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Must-Learn vs Bonus High-Pay Tools */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-950/75 border border-emerald-500/30 p-4">
                <h4 className="text-xs sm:text-sm font-bold text-emerald-300 flex items-center gap-1.5 mb-3">
                  <Wrench className="w-4 h-4" />
                  系所課程必學核心 AI 工具鏈
                </h4>
                <div className="space-y-2.5">
                  {activeDept.coreToolsMustLearn.map((t, i) => (
                    <div key={i} className="border-b border-slate-800/80 pb-2 last:border-0 last:pb-0">
                      <div className="font-mono text-xs font-bold text-white">{t.name}</div>
                      <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">{t.usage}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-slate-950/75 border border-amber-500/30 p-4">
                <h4 className="text-xs sm:text-sm font-bold text-amber-300 flex items-center gap-1.5 mb-3">
                  <Sparkles className="w-4 h-4" />
                  拉開起薪溢價之進階加分工具鏈
                </h4>
                <div className="space-y-2.5">
                  {activeDept.bonusToolsHighPay.map((t, i) => (
                    <div key={i} className="border-b border-slate-800/80 pb-2 last:border-0 last:pb-0">
                      <div className="font-mono text-xs font-bold text-amber-200">{t.name}</div>
                      <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">{t.usage}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 cols: 3-Layer Radar Chart */}
          <div className="xl:col-span-5 rounded-xl bg-slate-950/85 border border-slate-800 p-4 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-white text-center">
                【{activeDept.deptName.replace('（全校共同 AI 素養樞紐）', '')}】對接 104 職能落差雷達圖
              </h3>
              <p className="text-xs text-slate-400 text-center mt-0.5">
                灰色：傳統未改版基準 ｜ 橘色：104 雇主期望 ｜ 綠色：課程對齊後目標
              </p>
            </div>
            <div className="h-72 w-full my-2">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="66%" data={activeDept.radarComparison}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="dimension" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="傳統課程基準"
                    dataKey="traditionalBaseline"
                    stroke="#64748b"
                    fill="#64748b"
                    fillOpacity={0.25}
                  />
                  <Radar
                    name="104 雇主期望門檻"
                    dataKey="employerExpectation104"
                    stroke="#f59e0b"
                    fill="#f59e0b"
                    fillOpacity={0.2}
                  />
                  <Radar
                    name="導入 AI 對齊後目標"
                    dataKey="alignedTarget"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.3}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '0.75rem',
                      color: '#f8fafc'
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Recommended Certs */}
            <div className="rounded-lg bg-slate-900 border border-slate-800 p-3">
              <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 mb-1.5">
                <Award className="w-3.5 h-3.5" />
                建議搭配考取之專業／AI 認證：
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeDept.certificationsAndRedLines.recommendedCerts.map((cert, i) => (
                  <span
                    key={i}
                    className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-200 border border-emerald-500/30"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Industry Legal & Ethics Red Line */}
        <div className="rounded-xl bg-rose-950/35 border border-rose-500/40 p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-rose-100 leading-relaxed">
            <span className="font-bold text-rose-300">課程必教之產業法規與職業倫理紅線：</span>
            {activeDept.certificationsAndRedLines.industryRedLine}
          </div>
        </div>
      </section>
    </div>
  );
};
