import React, { useState, useMemo } from 'react';
import {
  FileCheck2,
  CheckSquare,
  Square,
  Copy,
  Check,
  Sparkles,
  Table2,
  Award
} from 'lucide-react';
import { DEPARTMENTS_ALIGNMENT_DATA } from '../data/yduCurriculumData';

interface Props {
  selectedDeptId: string;
  onSelectDept: (id: string) => void;
}

export const ResumeSimulatorAndMatrix: React.FC<Props> = ({
  selectedDeptId,
  onSelectDept
}) => {
  const activeDept =
    DEPARTMENTS_ALIGNMENT_DATA.find((d) => d.id === selectedDeptId) ||
    DEPARTMENTS_ALIGNMENT_DATA[0];

  const [completedItems, setCompletedItems] = useState<string[]>([
    'c0',
    'c1',
    'capstone',
    'ethics'
  ]);
  const [copiedResume, setCopiedResume] = useState<boolean>(false);

  const toggleItem = (key: string) => {
    setCompletedItems((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const checklistOptions = useMemo(() => {
    return [
      {
        key: 'c0',
        weight: 18,
        label: `完成課程實作①：${activeDept.courseTransformations[0].deliverableFor104}`
      },
      {
        key: 'c1',
        weight: 18,
        label: `完成課程實作②：${activeDept.courseTransformations[1].deliverableFor104}`
      },
      {
        key: 'c2',
        weight: 18,
        label: `完成課程實作③：${activeDept.courseTransformations[2].deliverableFor104}`
      },
      {
        key: 'capstone',
        weight: 22,
        label: `完成畢業專題代表作：${activeDept.capstonePortfolioProject.title}`
      },
      {
        key: 'cert',
        weight: 14,
        label: `取得雙證加持：${activeDept.certificationsAndRedLines.recommendedCerts[0]}`
      },
      {
        key: 'ethics',
        weight: 10,
        label: '熟稔該產業去識別化與法規紅線，作品集均附有真實查證與合規聲明'
      }
    ];
  }, [activeDept]);

  const readinessScore = useMemo(() => {
    return checklistOptions
      .filter((o) => completedItems.includes(o.key))
      .reduce((sum, o) => sum + o.weight, 0);
  }, [checklistOptions, completedItems]);

  const generated104ResumeParagraph = useMemo(() => {
    const coreTools = activeDept.coreToolsMustLearn.map((t) => t.name.split(' ')[0]).join('、');
    const bonusTool = activeDept.bonusToolsHighPay[0]?.name.split(' ')[0] || 'AI 自動化工具';
    const roleTarget = activeDept.target104Roles[0];
    return `【領域專業 × 生成式 AI 協作實績（目標職務：${roleTarget}）】
1. 專案背景與痛點解決：就讀${activeDept.deptName}期間，針對業界常見之高耗時作業痛點，主導開發「${activeDept.capstonePortfolioProject.title}」。
2. AI 工作流與工具鏈應用：整合 ${coreTools} 與 ${bonusTool} 建立標準化人機協作流程，並嚴格落實專業事實查核與個資／法規去識別化合規檢核。
3. 具體量化成效：${activeDept.capstonePortfolioProject.verificationMetric}（附線上作品集與實作成果展示連結）。`;
  }, [activeDept]);

  const handleCopyResume = () => {
    navigator.clipboard.writeText(generated104ResumeParagraph);
    setCopiedResume(true);
    setTimeout(() => setCopiedResume(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Section 1: Graduate 104 Resume & Portfolio Simulator */}
      <section className="rounded-2xl border border-cyan-500/35 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/35 p-6 shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 px-3 py-1 rounded-full mb-2">
              <FileCheck2 className="w-3.5 h-3.5" />
              畢業生求職即戰力模擬器（供學生職涯輔導與導師檢核使用）
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              對接 104 職缺條件「履歷量化實績 ＆ 擅長工具標籤」自動生成器
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              點選所屬系所並勾選已完成之課程交付物與證照，即刻檢視 104 徵才條件媒合度並一鍵複製高錄取率履歷段落：
            </p>
          </div>
        </div>

        {/* Dept Selector */}
        <div className="flex flex-wrap gap-2">
          {DEPARTMENTS_ALIGNMENT_DATA.map((d) => (
            <button
              key={d.id}
              onClick={() => onSelectDept(d.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                d.id === activeDept.id
                  ? 'bg-cyan-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {d.deptName.replace('（全校共同 AI 素養樞紐）', '')}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Left Checklist */}
          <div className="xl:col-span-6 space-y-2.5">
            <div className="text-xs font-bold text-slate-300 mb-1">
              勾選【{activeDept.deptName.replace('（全校共同 AI 素養樞紐）', '')}】學生已累積之實作里程碑：
            </div>
            {checklistOptions.map((item) => {
              const checked = completedItems.includes(item.key);
              return (
                <button
                  key={item.key}
                  onClick={() => toggleItem(item.key)}
                  className={`w-full text-left rounded-xl p-3.5 border transition-all flex items-start gap-3 cursor-pointer ${
                    checked
                      ? 'bg-cyan-600/15 border-cyan-400/60 text-white'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                  )}
                  <div className="text-xs sm:text-sm leading-relaxed flex-1">
                    {item.label}
                    <span className="ml-2 text-[11px] font-mono text-cyan-300">
                      (+{item.weight}%)
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Generated 104 Resume Output */}
          <div className="xl:col-span-6 rounded-xl bg-slate-950/90 border border-slate-800 p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-slate-400">
                  104 目標職缺「隱性 AI 條件」媒合準備度
                </span>
                <span className="text-2xl font-mono font-extrabold text-emerald-400">
                  {readinessScore}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden mb-4">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${readinessScore}%` }}
                />
              </div>

              {/* Recommended 104 Skill Tags */}
              <div className="mb-4">
                <div className="text-xs font-bold text-violet-300 mb-2">
                  建議填入 104 履歷【擅長工具／工作技能】關鍵字標籤（提高 HR 主動搜尋曝光率）：
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    ...activeDept.coreToolsMustLearn.map((t) => t.name.split(' (')[0]),
                    ...activeDept.bonusToolsHighPay.map((t) => t.name.split(' (')[0])
                  ].map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-violet-500/15 text-violet-200 border border-violet-500/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Generated Paragraph */}
              <div className="rounded-xl bg-slate-900 border border-slate-700 p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    104 履歷自傳／專案經歷「量化 AI 協作實績」範本：
                  </span>
                  <button
                    onClick={handleCopyResume}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white cursor-pointer"
                  >
                    {copiedResume ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> 已複製
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> 一鍵複製範本
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap text-xs text-slate-200 leading-relaxed font-sans">
                  {generated104ResumeParagraph}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Cross-Campus 11-Unit Master Planning Matrix (for Academic Affairs & IR) */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Table2 className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="text-lg font-bold text-white">
              全校 11 教學單位「對接 104 職缺工具配置 × 畢業代表作 × 建議證照」校務治理總表
            </h3>
            <p className="text-xs text-slate-400">
              供教務處課務規劃、教學發展中心軟體授權採購、職涯中心證照輔導與 IR 校務研究追蹤畢業生流向薪資溢價使用
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-3 px-3 font-semibold min-w-[110px]">所屬學院</th>
                <th className="py-3 px-3 font-semibold min-w-[155px]">系所／教學單位</th>
                <th className="py-3 px-3 font-semibold min-w-[180px]">104 主力對接職務</th>
                <th className="py-3 px-3 font-semibold min-w-[200px]">必學核心 AI 工具鏈</th>
                <th className="py-3 px-3 font-semibold min-w-[210px]">畢業專題代表作（Capstone）</th>
                <th className="py-3 px-3 font-semibold min-w-[190px]">建議雙證照組合</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {DEPARTMENTS_ALIGNMENT_DATA.map((d) => (
                <tr
                  key={d.id}
                  onClick={() => onSelectDept(d.id)}
                  className="hover:bg-slate-800/45 cursor-pointer transition-colors"
                >
                  <td className="py-3 px-3 font-semibold text-indigo-300">{d.collegeName}</td>
                  <td className="py-3 px-3 font-bold text-white">{d.deptName}</td>
                  <td className="py-3 px-3 text-slate-300 leading-relaxed">
                    {d.target104Roles.slice(0, 2).join('、')}
                  </td>
                  <td className="py-3 px-3 font-mono text-cyan-300 leading-relaxed">
                    {d.coreToolsMustLearn.map((t) => t.name.split(' (')[0]).join(' ＋ ')}
                  </td>
                  <td className="py-3 px-3 text-slate-200 leading-relaxed">
                    {d.capstonePortfolioProject.title}
                  </td>
                  <td className="py-3 px-3 text-emerald-300 leading-relaxed">
                    <span className="inline-flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 shrink-0" />
                      {d.certificationsAndRedLines.recommendedCerts.slice(0, 2).join('、')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
