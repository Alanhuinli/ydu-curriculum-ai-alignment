import React from 'react';
import {
  BookOpen,
  ArrowRight,
  Trophy,
  CheckCircle2,
  GraduationCap,
  Wrench
} from 'lucide-react';
import { DEPARTMENTS_ALIGNMENT_DATA } from '../data/yduCurriculumData';

interface Props {
  selectedDeptId: string;
  onSelectDept: (id: string) => void;
}

export const CurriculumPathwayView: React.FC<Props> = ({ selectedDeptId, onSelectDept }) => {
  const activeDept =
    DEPARTMENTS_ALIGNMENT_DATA.find((d) => d.id === selectedDeptId) ||
    DEPARTMENTS_ALIGNMENT_DATA[0];

  const fourYearStages = [
    {
      year: 'Year 1｜大一共同奠基',
      owner: '通識教育中心主責',
      focus: 'L1～L2 共通數位素養與學倫底盤',
      detail: '掌握結構化提示詞、NotebookLM 跨科自主讀書庫、Canva/Gamma 職場簡報力、去識別化與 AI 使用透明揭露聲明。'
    },
    {
      year: 'Year 2｜大二專業導入',
      owner: '三大專業學院核心必修',
      focus: 'Domain + AI 專業文書／教案／程式碼協作',
      detail: '將生成式 AI 嵌入各系核心課（如幼保六大領域教案、社工方案企劃、行銷多平台文案、資管/物聯網 AI 輔助編程、機電外文手冊排障）。'
    },
    {
      year: 'Year 3｜大三工作流實戰',
      owner: '各系進階實務／新南向雙語實習',
      focus: 'L2～L3 跨工具工作流與真實數據診斷',
      detail: '串接 POS/GA4/SPC 數據與自動化工具（Excel Copilot / Power BI / n8n / 多語客服 Bot / AIGC 控圖管線），產出量化減量增效數據。'
    },
    {
      year: 'Year 4 & 碩班｜產學畢業代表作',
      owner: '畢業專題／碩士班／在職專班',
      focus: '對齊 104 徵才條件之作品集與雙證照收割',
      detail: '完成解決在地企業／機構真實痛點之 Capstone 專題，同步考取國家專技／乙丙級技術士＋iPAS AI 應用規劃師證照，直通高薪面試。'
    }
  ];

  return (
    <div className="space-y-8">
      {/* 4-Year Campus-Wide Progression Architecture */}
      <section className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/35 p-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
          <GraduationCap className="w-6 h-6 text-indigo-400" />
          全校「通識奠基 × 院系深化」四年一貫 AI 職能縱向貫通架構
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {fourYearStages.map((st, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-mono font-bold text-cyan-300">{st.year}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200">
                    {st.owner}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{st.focus}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{st.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Department Course Transformation Selector & Cards */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              各系既有課程「AI 職能升級改造」與「104 履歷可驗證交付物」設計表
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              不必大幅增開新課名、不破壞既有專業核心學分，直接在系所既有必修／選修課中升級授課方式與評量產出：
            </p>
          </div>
        </div>

        {/* Dept Quick Switcher */}
        <div className="flex flex-wrap gap-2">
          {DEPARTMENTS_ALIGNMENT_DATA.map((d) => (
            <button
              key={d.id}
              onClick={() => onSelectDept(d.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                d.id === activeDept.id
                  ? 'bg-emerald-600 text-white shadow ring-1 ring-emerald-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {d.deptName.replace('（全校共同 AI 素養樞紐）', '')}
            </button>
          ))}
        </div>

        {/* 3 Signature Transformed Courses */}
        <div className="space-y-4">
          {activeDept.courseTransformations.map((ct, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-950/80 border border-slate-800 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  階段 {idx + 1}｜{ct.courseStage}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-cyan-400 mr-1" />
                  {ct.toolsIntegrated.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-200 border border-cyan-500/30"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
                <div className="lg:col-span-4 rounded-xl bg-slate-900/90 border border-slate-800 p-4">
                  <div className="text-[11px] font-bold text-slate-400 uppercase mb-1">
                    原傳統課程與授課模式
                  </div>
                  <div className="text-sm font-bold text-slate-200 leading-relaxed">
                    {ct.traditionalCourse}
                  </div>
                </div>

                <div className="lg:col-span-1 flex justify-center">
                  <ArrowRight className="w-5 h-5 text-emerald-400 rotate-90 lg:rotate-0" />
                </div>

                <div className="lg:col-span-6 rounded-xl bg-emerald-950/25 border border-emerald-500/30 p-4">
                  <div className="text-[11px] font-bold text-emerald-300 uppercase mb-1">
                    對接 104 隱藏條件之 AI 賦能教學升級設計
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-50 leading-relaxed">
                    {ct.aiUpgradedDesign}
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-slate-900/90 border border-amber-500/25 px-4 py-2.5 flex items-start sm:items-center gap-2 text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
                <span className="font-bold text-amber-300 shrink-0">學生期末可放進 104 履歷的交付物：</span>
                <span className="text-slate-200">{ct.deliverableFor104}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Capstone Flagship Project */}
        <div className="rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-emerald-950/40 border border-amber-500/40 p-5 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase">
            <Trophy className="w-4 h-4" />
            【{activeDept.deptName.replace('（全校共同 AI 素養樞紐）', '')}】畢業專題／求職代表作（Capstone Project）黃金提案
          </div>
          <h4 className="text-lg font-extrabold text-white">
            {activeDept.capstonePortfolioProject.title}
          </h4>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {activeDept.capstonePortfolioProject.description}
          </p>
          <div className="pt-1 text-xs font-semibold text-emerald-300">
            ★ 面試量化驗收指標：{activeDept.capstonePortfolioProject.verificationMetric}
          </div>
        </div>
      </section>
    </div>
  );
};
