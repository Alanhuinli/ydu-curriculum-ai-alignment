import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import {
  ArrowUpRight,
  Globe2,
  ShieldCheck,
  Layers,
  Award,
  TrendingUp
} from 'lucide-react';
import {
  COLLEGES_META,
  DEPARTMENTS_ALIGNMENT_DATA,
  DepartmentAlignment
} from '../data/yduCurriculumData';

interface Props {
  onSelectDept: (deptId: string) => void;
}

export const CampusMapOverview: React.FC<Props> = ({ onSelectDept }) => {
  const chartData = DEPARTMENTS_ALIGNMENT_DATA.map((d) => {
    const avgEmployer = Math.round(
      d.radarComparison.reduce((acc, r) => acc + r.employerExpectation104, 0) /
        d.radarComparison.length
    );
    const avgBaseline = Math.round(
      d.radarComparison.reduce((acc, r) => acc + r.traditionalBaseline, 0) /
        d.radarComparison.length
    );
    const avgAligned = Math.round(
      d.radarComparison.reduce((acc, r) => acc + r.alignedTarget, 0) /
        d.radarComparison.length
    );
    return {
      name: d.deptName.replace('學士學位學程', '學程').replace('（全校共同 AI 素養樞紐）', ''),
      傳統未改版基準: avgBaseline,
      '104雇主隱藏門檻': avgEmployer,
      導入AI對齊後目標: avgAligned
    };
  });

  const getDeptsByCollege = (cId: string): DepartmentAlignment[] =>
    DEPARTMENTS_ALIGNMENT_DATA.filter((d) => d.collegeId === cId);

  return (
    <div className="space-y-8">
      {/* Interactive 4-Quadrant Teaching Units Visual Map (Mirroring the Campus Structure Diagram) */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Layers className="w-6 h-6 text-cyan-400" />
              全校教學單位（三大院十系／學程 ＋ 通識教育中心）對接 104 職缺地圖
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              完整對應學校教學單位編制與多元學制。點擊任一系所卡片，即可一鍵進入該系專屬的「104 隱藏徵才條件拆解與課程 AI 改造藍圖」：
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 self-start lg:self-center">
            點擊任一系所立即深度檢視 →
          </span>
        </div>

        {/* 2x2 Quadrant Layout matching uploaded image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {COLLEGES_META.map((college) => {
            const depts = getDeptsByCollege(college.id);
            return (
              <div
                key={college.id}
                className={`rounded-2xl border ${college.borderColor} bg-slate-950/80 overflow-hidden flex flex-col shadow-lg`}
              >
                {/* Colored Header Banner matching screenshot */}
                <div className={`bg-gradient-to-r ${college.headerBg} px-5 py-3.5 flex items-center justify-between`}>
                  <h3 className="text-lg font-extrabold text-white tracking-wide">
                    {college.name}
                  </h3>
                  <span className="text-xs font-bold bg-black/25 text-white px-2.5 py-0.5 rounded-full">
                    {college.unitCount} 個教學單位
                  </span>
                </div>
                <div className="px-5 py-2.5 bg-slate-900/90 border-b border-slate-800 text-xs text-slate-300">
                  {college.positioning}
                </div>

                {/* Department List inside College */}
                <div className="divide-y divide-slate-800/80 flex-1">
                  {depts.map((dept) => (
                    <button
                      key={dept.id}
                      onClick={() => onSelectDept(dept.id)}
                      className="w-full text-left p-4 hover:bg-slate-900/90 transition-all group cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
                            {dept.deptName}
                            <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-cyan-400" />
                          </div>
                          <div className="mt-1.5 space-y-0.5">
                            {dept.programs.map((prog, pIdx) => (
                              <div key={pIdx} className="text-xs text-slate-400 pl-3.5">
                                {prog}
                              </div>
                            ))}
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-amber-300 shrink-0 max-w-[200px] truncate">
                          {dept.coreToolsMustLearn[0].name.split(' ')[0]} ＋ {dept.coreToolsMustLearn[1].name.split(' ')[0]}
                        </span>
                      </div>
                      <div className="mt-2.5 pl-3.5 text-xs text-emerald-300/90 font-medium">
                        ▸ {dept.salaryOrDemandHighlight}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Gap-Closing Quantitative Chart across All 11 Units */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            全校 11 教學單位對接 104 雇主期望之「AI 職能落差補齊幅度」量化對比
          </h3>
          <span className="text-xs text-slate-400">綜合六維職能指標平均分數（滿分 100）</span>
        </div>
        <p className="text-xs text-slate-400 mb-4">
          對比「傳統未導入 AI 之課程基準」與「104 職缺內文隱藏雇主門檻」，展示導入本課程對齊模組後各系畢業生競爭力躍升幅度：
        </p>
        <div className="h-96 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 20, left: 0, bottom: 50 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis
                dataKey="name"
                stroke="#cbd5e1"
                fontSize={11}
                interval={0}
                angle={-22}
                textAnchor="end"
              />
              <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '0.75rem',
                  color: '#f8fafc'
                }}
              />
              <Legend verticalAlign="top" height={36} />
              <Bar dataKey="傳統未改版基準" fill="#64748b" radius={[4, 4, 0, 0]} />
              <Bar dataKey="104雇主隱藏門檻" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              <Bar dataKey="導入AI對齊後目標" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Special Academic Tracks Highlights (New Southbound & Military/In-service Master's) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-pink-500/35 bg-gradient-to-br from-slate-900 to-pink-950/30 p-6">
          <div className="flex items-center gap-2.5 text-pink-300 font-bold text-base mb-2">
            <Globe2 className="w-5 h-5" />
            特殊學制對齊亮點 ①：新南向產學合作國際專班（觀光／餐旅／時尚）
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
            休閒創意學院旗下**觀光休閒管理系、餐旅經營系、時尚造型設計系**均設有新南向產學合作國際專班。過去外籍生受限於中文文書速度，往往僅能從事基層勞務；導入生成式 AI 後，反而能將其母語優勢轉化為台灣服務業最稀缺的**「雙語／多語數位儲備幹部」**：
          </p>
          <ul className="space-y-1.5 text-xs text-slate-200">
            <li>• <span className="text-pink-300 font-semibold">NotebookLM 雙語 SOP 助教：</span>將台灣 HACCP 食安法規、飯店內外場 SOP 與美容衛生規範轉為母語＋繁中雙語語音導讀，縮短產學實習適應期 50%。</li>
            <li>• <span className="text-pink-300 font-semibold">跨境多語客服與行銷：</span>運用 Claude / DeepL 與 Canva 多語排版，在星級飯店與旅行社負責東南亞入境旅客接待與跨境社群推廣。</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-cyan-500/35 bg-gradient-to-br from-slate-900 to-cyan-950/30 p-6">
          <div className="flex items-center gap-2.5 text-cyan-300 font-bold text-base mb-2">
            <ShieldCheck className="w-5 h-5" />
            特殊學制對齊亮點 ②：營區碩士在職專班 ＆ 碩士在職專班（資管／行銷／觀光）
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
            針對**資訊管理系營區碩士在職專班**及各系碩士在職專班學員，課程設計跳脫一般公有雲聊天工具，精準對齊公部門／國軍嚴格資安規範與中高階主管決策需求：
          </p>
          <ul className="space-y-1.5 text-xs text-slate-200">
            <li>• <span className="text-cyan-300 font-semibold">實體隔離內網（Air-gapped）私有 AI：</span>訓練以 Ollama + Dify 於無外網環境部署地端開源模型，安全建立非機密準則修訂檢索與後勤保養知識庫。</li>
            <li>• <span className="text-cyan-300 font-semibold">在職主管 AI 治理與 ROI 評估：</span>培養在職碩士生具備規劃部門 RPA / Power Automate 自動化與制定組織 AI 合規檢核標準（L4 治理層）之領導職能。</li>
          </ul>
        </div>
      </section>

      {/* Strategic Certification Banner */}
      <section className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Award className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white">
              全校畢業生投遞 104 履歷破冰關鍵：「領域專業證照 × AI 應用實證」雙證加持
            </h4>
            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
              根據 104 數據，科技創新學院與行銷流通系優先鎖定**經濟部「iPAS AI 應用規劃師」**與**「機器人／物聯網工程師」**；幼保、社工、餐旅、觀光、休運、時尚則以**國家專業證照／乙丙級技術士疊加「AI 減量增效量化作品集」**，面試邀約率最高可提升逾 50%。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
