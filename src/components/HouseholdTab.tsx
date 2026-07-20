/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HouseholdNutritionTrack, AgeBandMetrics } from '../types';
import {
  Plus,
  Users,
  Home,
  TrendingUp,
  AlertTriangle,
  ShieldCheck,
  Filter,
  Info
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';

interface HouseholdTabProps {
  households: HouseholdNutritionTrack[];
  setHouseholds: React.Dispatch<React.SetStateAction<HouseholdNutritionTrack[]>>;
  ageBands: AgeBandMetrics[];
  searchQuery: string;
  showToast?: (message: string) => void;
}

export default function HouseholdTab({
  households,
  setHouseholds,
  ageBands,
  searchQuery,
  showToast
}: HouseholdTabProps) {
  const [selectedDistrictFilter, setSelectedDistrictFilter] = useState<string>('All');
  const [selectedAccessFilter, setSelectedAccessFilter] = useState<string>('All');
  const [selectedDropoutFilter, setSelectedDropoutFilter] = useState<string>('All');

  // Form states for registering a new household
  const [showAddHousehold, setShowAddHousehold] = useState<boolean>(false);
  const [formHead, setFormHead] = useState<string>('');
  const [formDistrict, setFormDistrict] = useState<string>('Lira');
  const [formSubCounty, setFormSubCounty] = useState<string>('');
  const [formPreschoolers, setFormPreschoolers] = useState<number>(0);
  const [formSchoolAge, setFormSchoolAge] = useState<number>(0);
  const [formAccessStatus, setFormAccessStatus] = useState<HouseholdNutritionTrack['nutritionAccessStatus']>('Vulnerable');
  const [formMilkVolume, setFormMilkVolume] = useState<number>(0);
  const [formHasDropout, setFormHasDropout] = useState<boolean>(false);
  const [formDropoutReason, setFormDropoutReason] = useState<string>('');
  const [formNotes, setFormNotes] = useState<string>('');

  // Filtered households
  const filteredHouseholds = households.filter((hh) => {
    const districtMatch = selectedDistrictFilter === 'All' || hh.district === selectedDistrictFilter;
    const accessMatch = selectedAccessFilter === 'All' || hh.nutritionAccessStatus === selectedAccessFilter;
    const dropoutMatch =
      selectedDropoutFilter === 'All' ||
      (selectedDropoutFilter === 'With Dropout' && hh.hasSchoolDropout) ||
      (selectedDropoutFilter === 'No Dropout' && !hh.hasSchoolDropout);

    const searchMatch =
      !searchQuery.trim() ||
      hh.householdHead.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      hh.district.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      hh.subCounty.toLowerCase().includes(searchQuery.toLowerCase().trim());

    return districtMatch && accessMatch && dropoutMatch && searchMatch;
  });

  // Calculate household statistics
  const totalPreschoolers = filteredHouseholds.reduce((sum, h) => sum + h.preschoolersCount, 0);
  const totalSchoolAge = filteredHouseholds.reduce((sum, h) => sum + h.schoolAgeCount, 0);
  const totalHouseholdChildren = totalPreschoolers + totalSchoolAge;

  const severeDeficitHouseholds = filteredHouseholds.filter((h) => h.nutritionAccessStatus === 'Severe Deficit').length;
  const vulnerableHouseholds = filteredHouseholds.filter((h) => h.nutritionAccessStatus === 'Vulnerable').length;
  const severeOrVulnerableCount = severeDeficitHouseholds + vulnerableHouseholds;
  const vulnerabilityRate = filteredHouseholds.length > 0 ? Math.round((severeOrVulnerableCount / filteredHouseholds.length) * 100) : 0;

  const totalHouseholdsWithDropout = filteredHouseholds.filter((h) => h.hasSchoolDropout).length;
  const householdDropoutRate = filteredHouseholds.length > 0 ? Math.round((totalHouseholdsWithDropout / filteredHouseholds.length) * 100) : 0;

  // Chart data 1: Age band stunting & dropout rate
  const ageBandChartData = ageBands.map((band) => ({
    name: band.ageBand,
    malnutrition: band.malnutritionRate,
    dropout: band.dropoutRate,
    source: band.nutritionSource,
  }));

  // Chart data 2: Nutrition access status count
  const accessCounts = filteredHouseholds.reduce(
    (acc, curr) => {
      acc[curr.nutritionAccessStatus] = (acc[curr.nutritionAccessStatus] || 0) + 1;
      return acc;
    },
    { Secure: 0, 'Moderate Access': 0, Vulnerable: 0, 'Severe Deficit': 0 } as Record<string, number>
  );

  const pieData = [
    { name: 'Secure', value: accessCounts['Secure'], color: '#10b981' },
    { name: 'Moderate Access', value: accessCounts['Moderate Access'], color: '#84cc16' },
    { name: 'Vulnerable', value: accessCounts['Vulnerable'], color: '#fbbf24' },
    { name: 'Severe Deficit', value: accessCounts['Severe Deficit'], color: '#ef4444' },
  ].filter((d) => d.value > 0);

  // Form submit handler
  const handleAddHouseholdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formHead.trim() || !formSubCounty.trim()) return;

    const newHh: HouseholdNutritionTrack = {
      id: `hh-${Date.now()}`,
      householdHead: formHead,
      district: formDistrict,
      subCounty: formSubCounty,
      preschoolersCount: formPreschoolers,
      schoolAgeCount: formSchoolAge,
      nutritionAccessStatus: formAccessStatus,
      milkIntakeLitresPerMonth: formMilkVolume,
      hasSchoolDropout: formHasDropout,
      dropoutReason: formHasDropout ? formDropoutReason : undefined,
      lastCheckedDate: new Date().toISOString().substring(0, 10),
      notes: formNotes || undefined,
    };

    setHouseholds((prev) => [newHh, ...prev]);

    if (showToast) {
      showToast(`Registered Household of "${newHh.householdHead}" in ${newHh.district} district.`);
    }

    // Reset Form
    setFormHead('');
    setFormSubCounty('');
    setFormPreschoolers(0);
    setFormSchoolAge(0);
    setFormMilkVolume(0);
    setFormHasDropout(false);
    setFormDropoutReason('');
    setFormNotes('');
    setShowAddHousehold(false);
  };

  const getStatusBadgeClass = (status: HouseholdNutritionTrack['nutritionAccessStatus']) => {
    switch (status) {
      case 'Secure':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Moderate Access':
        return 'bg-lime-50 text-lime-700 border-lime-200';
      case 'Vulnerable':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Severe Deficit':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-8" id="household-ageband-tracker">
      {/* Intro info box */}
      <div className="bg-slate-50 border-l-4 border-indigo-500 p-4 rounded-r-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-slate-800 text-sm">Age Band Segregation & Household Vulnerability Tracker</h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Preschoolers (0-5yr) suffer from stunting at home before they reach school age. Monitor the 26% malnutrition rate in early childhood, audit household milk/food security, and track secondary dropout indicators.
          </p>
        </div>
        <button
          onClick={() => setShowAddHousehold(!showAddHousehold)}
          className="text-xs font-semibold bg-indigo-600 text-white px-3.5 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm shrink-0 flex items-center gap-1.5 self-start md:self-auto"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Household Record
        </button>
      </div>

      {/* Grid containing Age Band cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ageBands.map((band) => (
          <div key={band.ageBand} className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 font-mono uppercase tracking-wider">Age Group Profile</span>
              {band.ageBand.includes('0-5') ? (
                <span className="bg-rose-100 text-rose-800 text-[10px] px-2 py-0.5 rounded-full font-bold">Home Intervention</span>
              ) : band.ageBand.includes('6-12') ? (
                <span className="bg-blue-100 text-blue-800 text-[10px] px-2 py-0.5 rounded-full font-bold">School Fed</span>
              ) : (
                <span className="bg-slate-100 text-slate-800 text-[10px] px-2 py-0.5 rounded-full font-bold font-mono">Secondary</span>
              )}
            </div>

            <div>
              <h4 className="text-base font-extrabold text-slate-800">{band.ageBand}</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 italic">{band.nutritionSource}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-3">
              <div>
                <span className="text-[10px] text-slate-400 font-mono uppercase">Malnutrition Rate</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-xl font-bold text-rose-600">{band.malnutritionRate}%</span>
                </div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-mono uppercase">Enrolment & Dropout</span>
                <div className="text-slate-700 font-semibold text-xs mt-1">
                  {band.ageBand.includes('0-5') ? (
                    <span className="text-slate-400">Pre-school</span>
                  ) : (
                    <span>Enr: {band.enrolmentRate}% | Drp: {band.dropoutRate}%</span>
                  )}
                </div>
              </div>
            </div>

            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${band.ageBand.includes('0-5') ? 'bg-rose-500' : band.ageBand.includes('6-12') ? 'bg-emerald-500' : 'bg-blue-500'}`}
                style={{ width: `${band.malnutritionRate * 3}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Visual Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Bar chart for stunting and dropouts */}
        <div className="lg:col-span-8 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800 uppercase font-mono flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4 text-slate-600" /> Malnutrition & Dropout Segregation
              </h3>
              <p className="text-xs text-slate-500">Comparing outcomes across preschool, primary, and secondary age bands.</p>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageBandChartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft', offset: 10, style: { fill: '#64748b', fontSize: 10 } }} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-[#1e293b] text-slate-100 p-3 rounded-lg border border-slate-700 shadow-xl text-xs space-y-1">
                          <p className="font-bold">{payload[0].payload.name}</p>
                          <p className="text-rose-400">Malnutrition Rate: {payload[0].value}%</p>
                          <p className="text-indigo-400">Dropout Rate: {payload[1].value}%</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="malnutrition" name="Malnutrition Rate" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="dropout" name="School Dropout Rate" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie chart for household access */}
        <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800 uppercase font-mono flex items-center gap-1.5">
                <Home className="h-4 w-4 text-slate-600" /> Nutrition Access Levels
              </h3>
              <p className="text-xs text-slate-500">Distribution of tracked households.</p>
            </div>
          </div>

          {pieData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-xs text-slate-400 italic">
              No household data recorded.
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={65}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend Grid */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 w-full text-[10px] pt-2 border-t border-slate-100 font-mono">
                {pieData.map((d) => (
                  <div key={d.name} className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                    <span className="truncate text-slate-600">{d.name} ({d.value})</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Household Register Overlay / Section */}
      {showAddHousehold && (
        <div className="bg-white p-6 rounded-xl border border-indigo-200 shadow-md animate-fadeIn space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Users className="h-4.5 w-4.5 text-indigo-600" /> Register Household Check-In
            </h3>
            <button
              onClick={() => setShowAddHousehold(false)}
              className="text-xs text-slate-400 hover:text-slate-600 font-bold"
            >
              Cancel
            </button>
          </div>

          <form onSubmit={handleAddHouseholdSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            <div>
              <label className="block text-slate-600 font-semibold mb-1">Household Head Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Florence Akello"
                value={formHead}
                onChange={(e) => setFormHead(e.target.value)}
                className="w-full p-2 border border-slate-200 rounded focus:outline-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">District *</label>
              <select
                value={formDistrict}
                onChange={(e) => setFormDistrict(e.target.value)}
                className="w-full p-2 border border-slate-200 rounded focus:outline-indigo-500"
              >
                <option value="Lira">Lira</option>
                <option value="Gulu">Gulu</option>
                <option value="Mbarara">Mbarara</option>
                <option value="Oyam">Oyam</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">Sub-County *</label>
              <input
                type="text"
                required
                placeholder="e.g. Ojwina"
                value={formSubCounty}
                onChange={(e) => setFormSubCounty(e.target.value)}
                className="w-full p-2 border border-slate-200 rounded focus:outline-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">Preschoolers Count (0-5yr) *</label>
              <input
                type="number"
                min="0"
                value={formPreschoolers}
                onChange={(e) => setFormPreschoolers(parseInt(e.target.value) || 0)}
                className="w-full p-2 border border-slate-200 rounded focus:outline-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">School-Age Children (6-17yr) *</label>
              <input
                type="number"
                min="0"
                value={formSchoolAge}
                onChange={(e) => setFormSchoolAge(parseInt(e.target.value) || 0)}
                className="w-full p-2 border border-slate-200 rounded focus:outline-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">Household Nutrition Status *</label>
              <select
                value={formAccessStatus}
                onChange={(e) => setFormAccessStatus(e.target.value as HouseholdNutritionTrack['nutritionAccessStatus'])}
                className="w-full p-2 border border-slate-200 rounded focus:outline-indigo-500"
              >
                <option value="Secure">Secure (Consistent access)</option>
                <option value="Moderate Access">Moderate Access</option>
                <option value="Vulnerable">Vulnerable</option>
                <option value="Severe Deficit">Severe Deficit (Malnutrition risk)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">Est. Milk Intake (Litres/Month)</label>
              <input
                type="number"
                min="0"
                value={formMilkVolume}
                onChange={(e) => setFormMilkVolume(parseInt(e.target.value) || 0)}
                className="w-full p-2 border border-slate-200 rounded focus:outline-indigo-500"
              />
            </div>

            <div className="flex items-center gap-2 pt-5">
              <input
                type="checkbox"
                id="has-dropout"
                checked={formHasDropout}
                onChange={(e) => setFormHasDropout(e.target.checked)}
                className="h-4 w-4 accent-indigo-600"
              />
              <label htmlFor="has-dropout" className="font-semibold text-slate-700">School Dropout Recorded?</label>
            </div>

            {formHasDropout && (
              <div className="md:col-span-3">
                <label className="block text-slate-600 font-semibold mb-1">Reason for Dropout (Linked to hunger/poverty/fees)</label>
                <input
                  type="text"
                  placeholder="e.g. Inability to pay school lunch fees, or child helping farm"
                  value={formDropoutReason}
                  onChange={(e) => setFormDropoutReason(e.target.value)}
                  className="w-full p-2 border border-slate-200 rounded focus:outline-indigo-500"
                />
              </div>
            )}

            <div className="md:col-span-3">
              <label className="block text-slate-600 font-semibold mb-1">Notes / Vulnerability Details</label>
              <textarea
                rows={2}
                placeholder="Details of food supply, stunting symptoms, maternal health constraints..."
                value={formNotes}
                onChange={(e) => setFormNotes(e.target.value)}
                className="w-full p-2 border border-slate-200 rounded focus:outline-indigo-500"
              />
            </div>

            <div className="md:col-span-3 flex justify-end">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-5 py-2 rounded font-bold hover:bg-indigo-700 transition"
              >
                Save Record
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Household Access Log / Directory */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase font-mono">Household Access Log</h3>
            <p className="text-xs text-slate-500">Track child enrolment, stunting risk, and milk sufficiency levels.</p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            {/* District filter */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2 py-1.5 rounded-lg text-slate-600">
              <Filter className="h-3.5 w-3.5" />
              <span>District:</span>
              <select
                value={selectedDistrictFilter}
                onChange={(e) => setSelectedDistrictFilter(e.target.value)}
                className="bg-transparent font-bold focus:outline-none"
              >
                <option value="All">All Districts</option>
                <option value="Lira">Lira</option>
                <option value="Gulu">Gulu</option>
                <option value="Mbarara">Mbarara</option>
                <option value="Oyam">Oyam</option>
              </select>
            </div>

            {/* Access filter */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2 py-1.5 rounded-lg text-slate-600">
              <Filter className="h-3.5 w-3.5" />
              <span>Access:</span>
              <select
                value={selectedAccessFilter}
                onChange={(e) => setSelectedAccessFilter(e.target.value)}
                className="bg-transparent font-bold focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Secure">Secure</option>
                <option value="Moderate Access">Moderate Access</option>
                <option value="Vulnerable">Vulnerable</option>
                <option value="Severe Deficit">Severe Deficit</option>
              </select>
            </div>

            {/* Dropout filter */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2 py-1.5 rounded-lg text-slate-600">
              <Filter className="h-3.5 w-3.5" />
              <span>Dropouts:</span>
              <select
                value={selectedDropoutFilter}
                onChange={(e) => setSelectedDropoutFilter(e.target.value)}
                className="bg-transparent font-bold focus:outline-none"
              >
                <option value="All">All Dropouts</option>
                <option value="With Dropout">With Dropout</option>
                <option value="No Dropout">No Dropout</option>
              </select>
            </div>
          </div>
        </div>

        {/* Directory Table */}
        {filteredHouseholds.length === 0 ? (
          <div className="text-center py-10 text-xs text-slate-500 italic">
            No household matching current criteria. Try adjusting the top search or filter options.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-xs text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-mono text-[10px]">
                <tr>
                  <th className="px-4 py-3">Household Head</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3 text-center">Preschoolers (0-5)</th>
                  <th className="px-4 py-3 text-center">School-Age (6-17)</th>
                  <th className="px-4 py-3">Monthly Milk (L)</th>
                  <th className="px-4 py-3">Access Status</th>
                  <th className="px-4 py-3 text-center">School Dropout</th>
                  <th className="px-4 py-3">Last Checked</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredHouseholds.map((hh) => (
                  <tr key={hh.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3.5">
                      <span className="font-bold text-slate-800">{hh.householdHead}</span>
                      {hh.notes && <p className="text-[10px] text-slate-400 mt-0.5 max-w-xs truncate">{hh.notes}</p>}
                    </td>
                    <td className="px-4 py-3.5">
                      {hh.subCounty}, <span className="font-bold text-slate-500">{hh.district}</span>
                    </td>
                    <td className="px-4 py-3.5 text-center font-bold text-indigo-600">
                      {hh.preschoolersCount}
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      {hh.schoolAgeCount}
                    </td>
                    <td className="px-4 py-3.5 font-mono font-bold">
                      {hh.milkIntakeLitresPerMonth} L
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2 py-0.5 rounded border text-[10px] font-bold ${getStatusBadgeClass(hh.nutritionAccessStatus)}`}>
                        {hh.nutritionAccessStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      {hh.hasSchoolDropout ? (
                        <div className="inline-flex items-center gap-1 text-rose-600" title={hh.dropoutReason}>
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span className="text-[10px] font-bold">YES</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1 text-emerald-600">
                          <span className="text-[10px] font-bold text-emerald-600">No</span>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-slate-400 font-mono text-[10px]">
                      {hh.lastCheckedDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
