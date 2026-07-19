/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Region } from '../types';
import { initialRegions, BENCHMARK_200_LITRES } from '../data/seedData';
import { Info, ShieldAlert, CheckCircle2, FlaskConical, UserCheck, Eye, TrendingDown, BarChart3 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface DashboardTabProps {
  regions: Region[];
  searchQuery: string;
}

export default function DashboardTab({ regions, searchQuery }: DashboardTabProps) {
  const [selectedRegion, setSelectedRegion] = useState<Region>(regions[2]); // Default to Ankole (best-served)

  // Auto-select region if user searches for it
  useEffect(() => {
    if (searchQuery.trim()) {
      const matched = regions.find((r) =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
      );
      if (matched) {
        setSelectedRegion(matched);
      }
    }
  }, [searchQuery, regions]);

  // Calculate statistics for the selected region
  const avgConsumption = (selectedRegion.estimated_consumption_min + selectedRegion.estimated_consumption_max) / 2;
  const gapPercentage = Math.round(((BENCHMARK_200_LITRES - avgConsumption) / BENCHMARK_200_LITRES) * 100);

  // Prepare chart data comparing actual average consumption against the 200L benchmark
  const chartData = regions.map((r) => {
    const avg = (r.estimated_consumption_min + r.estimated_consumption_max) / 2;
    const deficit = Math.max(0, BENCHMARK_200_LITRES - avg);
    return {
      name: r.name,
      actual: avg,
      deficit: deficit,
      benchmark: BENCHMARK_200_LITRES,
      color: r.colorHex,
    };
  }).sort((a, b) => b.deficit - a.deficit); // Sort by highest deficit first for maximum visibility of unmet needs

  const handleBarClick = (data: any) => {
    if (data && data.name) {
      const matched = regions.find((r) => r.name.toLowerCase() === data.name.toLowerCase());
      if (matched) {
        setSelectedRegion(matched);
      }
    }
  };

  // Custom tooltips matching the modern, highly informative aesthetic
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#1e293b] text-slate-100 p-3 rounded-lg border border-slate-700 shadow-xl text-xs space-y-1.5 font-sans">
          <p className="font-bold text-sm text-slate-200">{data.name} Sub-region</p>
          <div className="border-t border-slate-700/60 pt-1.5 space-y-1">
            <p className="flex justify-between gap-6 text-emerald-400 font-mono">
              <span>Avg Consumption:</span>
              <span><strong>{data.actual.toFixed(1)} L</strong></span>
            </p>
            <p className="flex justify-between gap-6 text-rose-400 font-mono">
              <span>Milk Deficit:</span>
              <span><strong>{data.deficit.toFixed(1)} L</strong></span>
            </p>
            <p className="flex justify-between gap-6 text-slate-400 font-mono">
              <span>FAO Target:</span>
              <span><strong>{data.benchmark} L</strong></span>
            </p>
          </div>
          <p className="text-[10px] text-slate-400 italic mt-1 font-mono">Click bar to select region</p>
        </div>
      );
    }
    return null;
  };

  // Custom visual SVG representation of Uganda Regions (Stylized Map coordinates)
  // Designed as an interactive coordinate grid that looks like a geographic map
  const mapRegions = [
    {
      name: 'West Nile',
      path: 'M 100,50 L 170,50 L 150,130 L 70,110 Z',
      labelX: 120,
      labelY: 85,
    },
    {
      name: 'Acholi',
      path: 'M 170,50 L 290,60 L 270,140 L 150,130 Z',
      labelX: 220,
      labelY: 95,
    },
    {
      name: 'Karamoja',
      path: 'M 290,60 L 390,70 L 370,180 L 270,140 Z',
      labelX: 330,
      labelY: 115,
    },
    {
      name: 'Lango',
      path: 'M 150,130 L 270,140 L 250,210 L 170,200 Z',
      labelX: 210,
      labelY: 175,
    },
    {
      name: 'Central',
      path: 'M 140,230 L 250,210 L 270,330 L 130,350 Z',
      labelX: 195,
      labelY: 280,
    },
    {
      name: 'Eastern',
      path: 'M 270,140 L 370,180 L 350,310 L 270,330 Z',
      labelX: 315,
      labelY: 240,
    },
    {
      name: 'Ankole',
      path: 'M 50,240 L 140,230 L 130,350 L 40,360 Z',
      labelX: 90,
      labelY: 300,
    },
  ];

  return (
    <div className="space-y-8" id="nutrition-gap-dashboard">
      {/* Overview Intro */}
      <div className="bg-blue-50/50 border-l-4 border-blue-500 p-4 rounded-r-lg shadow-xs">
        <div className="flex gap-3">
          <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-slate-800 text-sm">Understanding the Milk Consumption Gap</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Uganda's annual dietary target benchmarks represent a standard <strong>200 litres per person</strong> to satisfy childhood nutritional calcium and micro-nutrient requirements. Actual consumption levels vary significantly across sub-regions. The map below helps visualize where efforts are most urgently needed.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Interactive SVG Map Column */}
        <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans">Interactive Consumption Map</h3>
                <p className="text-xs text-slate-500">Click on any region to inspect estimated milk availability metrics.</p>
              </div>
              <span className="text-[10px] bg-slate-100 border border-slate-200 text-slate-600 px-2 py-1 rounded font-mono uppercase">
                Estimates: 2023 - 2024
              </span>
            </div>

            {/* Map Canvas */}
            <div className="relative w-full aspect-[4/3] max-w-[450px] mx-auto bg-slate-50 rounded-lg border border-slate-100 overflow-hidden flex items-center justify-center">
              <svg
                viewBox="0 0 420 400"
                className="w-full h-full p-4 filter drop-shadow-md select-none"
                aria-label="Uganda Milk Gap Interactive Map"
              >
                {/* Background Grid Pattern (Subtle) */}
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148, 163, 184, 0.05)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Region Polygons */}
                {mapRegions.map((r) => {
                  const regionData = regions.find((reg) => reg.name.toLowerCase() === r.name.toLowerCase()) || selectedRegion;
                  const isSelected = selectedRegion.name.toLowerCase() === r.name.toLowerCase();

                  return (
                    <g key={r.name} className="cursor-pointer" onClick={() => setSelectedRegion(regionData)}>
                      <path
                        d={r.path}
                        fill={regionData.colorHex}
                        fillOpacity={isSelected ? 0.95 : 0.65}
                        stroke={isSelected ? '#0f172a' : '#ffffff'}
                        strokeWidth={isSelected ? 2.5 : 1.5}
                        className="transition-all duration-200 hover:fill-opacity-90"
                      />
                      <text
                        x={r.labelX}
                        y={r.labelY}
                        textAnchor="middle"
                        fill={isSelected ? '#000000' : '#1e293b'}
                        className={`text-[10px] font-semibold select-none pointer-events-none transition-all duration-200 ${
                          isSelected ? 'font-bold scale-110 fill-slate-900' : 'fill-slate-700'
                        }`}
                      >
                        {r.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Map Legend */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <h4 className="text-xs font-semibold text-slate-700 mb-2">Regional Gap Key (% Below 200L Benchmark)</h4>
            <div className="flex flex-wrap gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-sm border border-slate-300" style={{ backgroundColor: 'rgba(239, 68, 68, 0.65)' }} />
                <span className="text-slate-600 text-[11px]">&gt; 90% Gap (West Nile)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-sm border border-slate-300" style={{ backgroundColor: 'rgba(249, 115, 22, 0.65)' }} />
                <span className="text-slate-600 text-[11px]">80%–90% Gap (Lango, Eastern)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-sm border border-slate-300" style={{ backgroundColor: 'rgba(132, 204, 22, 0.65)' }} />
                <span className="text-slate-600 text-[11px]">60%–70% Gap (Central)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-sm border border-slate-300" style={{ backgroundColor: 'rgba(16, 185, 129, 0.65)' }} />
                <span className="text-slate-600 text-[11px]">&lt; 20% Gap (Ankole)</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2.5 italic">
              * Note: Boundaries and figures shown are for public advocacy and program coordination purposes only. Regions are styled to identify nutritional deficits objectively, without labeling communities as "failing."
            </p>
          </div>
        </div>

        {/* Region Detail Cards Column */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold tracking-wider text-blue-600 uppercase">
                  Selected Region Detail
                </span>
                {searchQuery.trim() && selectedRegion.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) && (
                  <span className="text-[9px] bg-amber-100 border border-amber-200 text-amber-800 px-1.5 py-0.5 rounded-full font-bold font-mono animate-pulse">
                    SEARCH MATCH
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 font-sans mt-0.5">{selectedRegion.name} Sub-region</h3>
            </div>

            {/* Benchmark vs Actual Bar Chart */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-xs text-slate-500 block font-mono">ESTIMATED ANNUAL INTAKE</span>
                  <span className="text-lg font-bold text-slate-800">
                    {selectedRegion.estimated_consumption_min} – {selectedRegion.estimated_consumption_max} Litres
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 block font-mono">BENCHMARK TARGET</span>
                  <span className="text-lg font-bold text-slate-500">{BENCHMARK_200_LITRES} Litres</span>
                </div>
              </div>

              {/* Graphical Visual Comparison Bar */}
              <div className="space-y-1.5">
                <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden relative border border-slate-200">
                  {/* Selected Region Fill */}
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (avgConsumption / BENCHMARK_200_LITRES) * 100)}%`,
                      backgroundColor: selectedRegion.colorHex,
                    }}
                  />
                  {/* 200L Marker indicator */}
                  <div className="absolute right-0 top-0 bottom-0 w-0.5 bg-slate-400 opacity-60" />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>0L</span>
                  <span>Actual: {avgConsumption}L</span>
                  <span>Target: 200L</span>
                </div>
              </div>
            </div>

            {/* Gap Display Box */}
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-rose-50 text-rose-600 rounded-full">
                  <TrendingDown className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-medium text-slate-500 block">REMAINING NUTRITIONAL GAP</span>
                  <span className="text-sm text-slate-800 font-semibold">
                    Approximately <strong className="text-rose-600">{gapPercentage}%</strong> below benchmark
                  </span>
                </div>
              </div>
            </div>

            {/* Source Information */}
            <div className="space-y-2 pt-2 text-xs">
              <h4 className="font-semibold text-slate-700">Data Source & Methodology</h4>
              <div className="bg-slate-50 p-3 rounded border border-slate-100 text-slate-600 leading-relaxed font-sans">
                <p className="font-medium text-[11px] text-slate-700">{selectedRegion.source}</p>
                <p className="text-[10px] text-slate-500 mt-1">
                  Reported Period: <strong>{selectedRegion.estimate_year}</strong>. Figures are regional estimates compiled from agricultural milk yields, household food consumption diaries, and local health office tracking.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Stats Summary info card */}
          <div className="bg-[#1e293b] text-slate-100 p-6 rounded-xl border border-slate-700 shadow-sm">
            <h4 className="font-bold text-sm tracking-wider uppercase text-blue-400 font-mono mb-2">
              Action Plan Goal
            </h4>
            <p className="text-xs leading-relaxed text-slate-300">
              By launching 12-week School Milk Pilots, our target is to supply at least <strong>3 servings (approx. 250ml each) of safe milk per child per week</strong>. This simple action translates raw agricultural surplus into immediate local child growth and dietary security.
            </p>
          </div>
        </div>
      </div>

      {/* Recharts Bar Chart Section */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5" id="regional-deficit-chart-container">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-sans flex items-center gap-2">
              <BarChart3 className="h-5.5 w-5.5 text-blue-600" />
              Regional Nutrition Deficit Analyzer
            </h3>
            <p className="text-xs text-slate-500">
              Comparing average annual per capita consumption against the target benchmark (200 Litres).
            </p>
          </div>
          {searchQuery.trim() && (
            <span className="text-[10px] bg-blue-50 text-blue-800 border border-blue-100 px-2.5 py-1 rounded-full font-bold font-mono self-start">
              Filtered: "{searchQuery}"
            </span>
          )}
        </div>

        {/* Chart container */}
        <div className="h-80 w-full pt-2" id="recharts-regional-deficit-bar">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#475569', fontSize: 11 }}
                axisLine={{ stroke: '#cbd5e1' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: '#475569', fontSize: 11 }}
                axisLine={{ stroke: '#cbd5e1' }}
                tickLine={false}
                unit="L"
                domain={[0, 210]}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
              <Legend 
                verticalAlign="top" 
                height={36} 
                iconType="circle"
                wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace' }}
              />
              <Bar 
                dataKey="actual" 
                name="Avg Consumption" 
                stackId="a" 
                radius={[0, 0, 0, 0]}
                cursor="pointer"
              >
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-actual-${index}`} 
                    fill={entry.color} 
                    fillOpacity={selectedRegion.name === entry.name ? 0.95 : 0.45}
                    onClick={() => handleBarClick(entry)}
                  />
                ))}
              </Bar>
              <Bar 
                dataKey="deficit" 
                name="Deficit to 200L Target" 
                stackId="a" 
                radius={[4, 4, 0, 0]}
                cursor="pointer"
              >
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-deficit-${index}`} 
                    fill="#e2e8f0" 
                    fillOpacity={selectedRegion.name === entry.name ? 1 : 0.6}
                    stroke={selectedRegion.name === entry.name ? entry.color : 'transparent'}
                    strokeWidth={1.5}
                    onClick={() => handleBarClick(entry)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-slate-50 p-3 rounded-lg text-xs text-slate-500 border border-slate-100">
          <span className="font-medium text-[11px] text-slate-600">
            💡 Pro-Tip: Click on any bar in the chart to select that region and inspect its detailed data in the side panel!
          </span>
          <span className="text-[10px] italic font-mono">
            * Stacked sum equals the 200L FAO benchmark.
          </span>
        </div>
      </div>

      {/* Critical Program Safeguards Section */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="border-b border-slate-100 pb-4 mb-6">
          <h3 className="text-lg font-bold text-slate-900 font-sans">Critical Programme Quality & Safeguards</h3>
          <p className="text-xs text-slate-500">
            Nutritional adequacy cannot be reduced to milk volume alone. Our pilot models mandate strict operational protocols:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex gap-3">
            <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg shrink-0 h-10 w-10 flex items-center justify-center font-bold">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Pasteurisation & Food Safety</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Raw milk distribution is strictly prohibited. All supplied milk must undergo professional pasteurisation and quality checks to eliminate pathogen hazards.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="p-2 bg-blue-50 text-blue-700 rounded-lg shrink-0 h-10 w-10 flex items-center justify-center font-bold">
              <FlaskConical className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Cold-Chain & Storage Logs</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Suppliers must use calibrated coolers. Schools log temperature checks upon delivery to ensure safety, tracking freshness down to local points of consumption.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="p-2 bg-amber-50 text-amber-700 rounded-lg shrink-0 h-10 w-10 flex items-center justify-center font-bold">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Parental Consent & Education</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                No child is enrolled without prior written parental consent. Parents participate in community dietary education sessions about hygiene and child growth.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="p-2 bg-indigo-50 text-indigo-700 rounded-lg shrink-0 h-10 w-10 flex items-center justify-center font-bold">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Lactose & Allergy Alternatives</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                An equal nutritious alternative (such as high-protein soy milk or locally prepared high-iron porridge) is provided for children with lactose intolerance or milk allergies.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="p-2 bg-purple-50 text-purple-700 rounded-lg shrink-0 h-10 w-10 flex items-center justify-center font-bold">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Independent Delivery Auditing</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Random audits by community committees verify delivery slips, attendance books, and pricing reports to prevent financial leakage and guarantee integrity.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="p-2 bg-rose-50 text-rose-700 rounded-lg shrink-0 h-10 w-10 flex items-center justify-center font-bold">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Ugandan Data Privacy</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Complying with Uganda's Data Protection Act, no precise child medical data, household coordinates, or student names are stored. Only aggregated attendance is kept.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
