/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OutcomeObservation } from '../types';
import { initialOutcomes } from '../data/seedData';
import { BookOpen, AlertTriangle, HelpCircle, GraduationCap, BarChart2, CheckCircle2, FlaskConical } from 'lucide-react';

interface ComparisonTabProps {
  outcomes: OutcomeObservation[];
  searchQuery: string;
}

export default function ComparisonTab({ outcomes, searchQuery }: ComparisonTabProps) {
  const [selectedIndicator, setSelectedIndicator] = useState<OutcomeObservation['indicator']>('Stunting Rate');

  // Filter observations for the selected indicator
  const indicatorObservations = outcomes.filter((obs) => {
    const matchesIndicator = obs.indicator === selectedIndicator;
    const matchesSearch = !searchQuery.trim() || 
      obs.district.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      obs.region.toLowerCase().includes(searchQuery.toLowerCase().trim());
    return matchesIndicator && matchesSearch;
  });

  // Formulate research questions based on the selected indicator
  const getIndicatorResearchQuestions = (indicator: OutcomeObservation['indicator']) => {
    switch (indicator) {
      case 'Stunting Rate':
        return [
          {
            q: 'Does higher regional milk supply correlate directly with lower childhood stunting, or is the relationship driven by overall agricultural wealth and diet diversification?',
            details: 'While southwest districts like Mbarara (high milk intake) show lower stunting rates (18.2%) compared to West Nile or Lango (around 30%), stunting is a multi-factorial result of maternal health, breastfeeding habits, sanitation, and frequent childhood infections.',
          },
          {
            q: 'How does seasonal volatility in dairy production affect chronic stunting measurements?',
            details: 'Unlike height-for-age (which measures chronic, long-term undernutrition), milk availability fluctuates with dry and wet seasons. Research must measure whether preservation (e.g. powder milk, long-life pasteurized milk) offers more stable protective benefits.',
          },
        ];
      case 'Poverty Index':
        return [
          {
            q: 'Is milk consumption merely a proxy for household disposable income rather than an independent nutritional variable?',
            details: 'Ankole sub-region possesses massive cattle corridors which generate stable dairy incomes. In Lango and West Nile, other cash crops dominate but lack the constant year-round cash flow of dairy farming, directly impacting general food-purchasing power.',
          },
          {
            q: 'Can subsidized institutional school milk programs bypass household poverty constraints to improve nutrition?',
            details: 'School-level distribution seeks to decouple child milk consumption from direct household affordability, but we must investigate if it creates dependency or redirects dairy expenditures away from home meals.',
          },
        ];
      case 'School Attendance':
        return [
          {
            q: 'Does providing school milk act as a primary enrollment incentive, or does it merely stabilize attendance during hunger seasons?',
            details: 'Attendance increases on milk delivery days have been observed in early pilots, yet it remains unclear if this draws new children into schools or simply shifts absenteeism, and whether the effect persists over a full 3-term academic year.',
          },
          {
            q: 'How do alternative breakfast programs (such as locally-sourced high-iron maize porridge) compare as attendance incentives?',
            details: 'Dairy requires clean water and cooling. Side-by-side cost-efficiency research is required to evaluate if simpler, dry-stored grain porridge yields comparable attendance boosts at lower logistical costs.',
          },
        ];
      case 'PLE Exam Pass Rate':
        return [
          {
            q: 'What are the intermediate cognitive variables connecting nutrition to Primary Leaving Examination (PLE) performance?',
            details: 'We must strictly avoid the simplistic claim that "drinking milk makes children pass exams." Broader regional disparities in PLE passes (e.g., Mbarara 94.8% vs Lira 84.2%) are heavily confounded by teacher-to-pupil ratios, school electricity, textbook supply, and maternal literacy.',
          },
          {
            q: 'Does morning milk supply reduce classroom lethargy, directly increasing active teaching hours?',
            details: 'Measuring cognitive focus (reducing morning hunger-induced drowsiness) through teacher diaries is a critical intermediate research step that does not rely on standardized annual examination scores.',
          },
        ];
      default:
        return [];
    }
  };

  const activeQuestions = getIndicatorResearchQuestions(selectedIndicator);

  return (
    <div className="space-y-8" id="evidence-comparison">
      {/* Intro Warning and Framing */}
      <div className="bg-slate-50 border-l-4 border-blue-500 p-4 rounded-r-lg shadow-sm">
        <div className="flex gap-3">
          <AlertTriangle className="h-5 w-5 text-slate-700 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-slate-800 text-sm">Causality Safeguard & Scientific Integrity</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              This platform compares regional dairy access with properly sourced district indicators. However, we <strong>report correlations strictly as research questions</strong>, never as causal proof. For example, low milk intake does not directly cause poor examination performance; both are influenced by intersecting multi-dimensional poverty factors.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Selection and Comparison Visualizer (Left Column) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-6">
              <h3 className="text-sm font-bold text-slate-800 uppercase font-mono">Cross-District Indicator Comparison</h3>
              <p className="text-xs text-slate-500">Select an indicator to contrast against estimated local milk consumption.</p>
            </div>

            {/* Indicator Selector Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
              {(['Stunting Rate', 'Poverty Index', 'School Attendance', 'PLE Exam Pass Rate'] as const).map((ind) => (
                <button
                  key={ind}
                  onClick={() => setSelectedIndicator(ind)}
                  className={`py-2 px-3 text-[11px] font-bold border rounded-lg transition text-center ${
                    selectedIndicator === ind
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>

            {/* Side-by-Side Comparison Graphic */}
            <div className="space-y-6">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide font-mono">
                Selected Comparison: {selectedIndicator} vs Annual Milk Consumption
              </h4>

              <div className="space-y-4">
                {indicatorObservations.map((obs) => {
                  return (
                    <div key={obs.district} className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                      {/* Title Row */}
                      <div className="flex justify-between items-center border-b border-slate-200/50 pb-2">
                        <div>
                          <span className="text-sm font-bold text-slate-800">{obs.district} District</span>
                          <span className="text-[10px] text-slate-400 font-mono ml-2">({obs.region} Region)</span>
                        </div>
                        <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-mono font-bold">
                          Avg Consumption: {obs.milk_consumption_avg} L / Year
                        </span>
                      </div>

                      {/* Bar Visualizations */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        {/* Milk Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px] font-mono text-slate-500">
                            <span>ANNUAL MILK CONSUMPTION</span>
                            <span className="font-bold text-slate-700">{obs.milk_consumption_avg}L</span>
                          </div>
                          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-600 rounded-full"
                              style={{ width: `${(obs.milk_consumption_avg / 200) * 100}%` }}
                            />
                          </div>
                        </div>

                        {/* Indicator Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px] font-mono text-slate-500">
                            <span>{selectedIndicator.toUpperCase()}</span>
                            <span className="font-bold text-slate-700">{obs.value}%</span>
                          </div>
                          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                selectedIndicator === 'Stunting Rate' || selectedIndicator === 'Poverty Index'
                                  ? 'bg-rose-500'
                                  : 'bg-indigo-600'
                              }`}
                              style={{ width: `${obs.value}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Source attribution inside card */}
                      <div className="text-[9px] text-slate-400 italic">
                        Source: {obs.source} ({obs.reporting_period})
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-[10px] text-slate-400 leading-relaxed italic">
            * Note: This comparison highlights the structural overlap of health, income, and educational challenges, confirming that a holistic multi-sector approach is needed.
          </div>
        </div>

        {/* Formulated Research Questions (Right Column) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
            <div>
              <span className="text-[11px] font-mono font-bold tracking-wider text-blue-600 uppercase flex items-center gap-1">
                <BookOpen className="h-4.5 w-4.5" /> Analytical Framework
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1">Formulated Research Questions</h3>
              <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                To maintain scientific integrity, developmental agencies and local ministries should frame correlations surrounding {selectedIndicator} as academic inquiries rather than direct outcomes.
              </p>
            </div>

            {/* Questions stack */}
            <div className="space-y-4">
              {activeQuestions.map((q, idx) => (
                <div key={idx} className="border border-slate-100 bg-slate-50/50 p-4 rounded-xl space-y-2">
                  <div className="flex gap-2">
                    <span className="text-xs bg-slate-800 text-white rounded-full w-5 h-5 flex items-center justify-center shrink-0 font-bold font-mono">
                      Q{idx + 1}
                    </span>
                    <h4 className="text-xs font-bold text-slate-800 leading-relaxed">
                      {q.q}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed pl-7">
                    {q.details}
                  </p>
                </div>
              ))}
            </div>

            {/* Pilot Limitations Warning Block */}
            <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-amber-800">
                <FlaskConical className="h-5 w-5 shrink-0" />
                <h4 className="text-xs font-bold uppercase tracking-wider font-mono">12-Week Pilot Limitations</h4>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                A 12-week pilot program is only sufficient to measure <strong>operational feasibility</strong> (delivery success, milk safety compliance, student acceptance, and simple class attendance).
              </p>
              <div className="border-t border-amber-200/50 pt-2 text-[10px] text-slate-500 leading-relaxed">
                <strong>Important:</strong> Long-term outcomes such as <strong>Height-for-Age (stunting)</strong> and <strong>standardized PLE exam results</strong> require multi-year, randomized controlled trial (RCT) research designs. They must not be claimed as direct outcomes of a short-term school milk intervention.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
