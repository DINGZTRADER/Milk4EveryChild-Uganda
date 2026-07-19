/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { School, MilkDelivery } from '../types';
import { Plus, Calendar, ShieldCheck, DollarSign, Activity, Truck, Check, AlertTriangle, Filter, ClipboardList } from 'lucide-react';

interface TrackerTabProps {
  schools: School[];
  setSchools: React.Dispatch<React.SetStateAction<School[]>>;
  deliveries: MilkDelivery[];
  setDeliveries: React.Dispatch<React.SetStateAction<MilkDelivery[]>>;
  searchQuery: string;
  showToast?: (message: string) => void;
}

export default function TrackerTab({ schools, setSchools, deliveries, setDeliveries, searchQuery, showToast }: TrackerTabProps) {
  const [selectedDistrictFilter, setSelectedDistrictFilter] = useState<string>('All');
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>('All');
  
  // State for recording a new delivery
  const [formSchoolId, setFormSchoolId] = useState<string>(schools[0]?.id || '');
  const [formDate, setFormDate] = useState<string>(new Date().toISOString().substring(0, 10));
  const [formLitres, setFormLitres] = useState<number>(100);
  const [formSupplier, setFormSupplier] = useState<string>('');
  const [formCost, setFormCost] = useState<number>(200000);
  const [formStatus, setFormStatus] = useState<MilkDelivery['delivery_status']>('Delivered');
  const [formSuccessMessage, setFormSuccessMessage] = useState<string>('');

  // State for registering a new school (district officer role)
  const [showAddSchool, setShowAddSchool] = useState<boolean>(false);
  const [newSchoolName, setNewSchoolName] = useState<string>('');
  const [newSchoolDistrict, setNewSchoolDistrict] = useState<string>('Lira');
  const [newSchoolEnrolment, setNewSchoolEnrolment] = useState<number>(400);
  const [newSchoolParticipants, setNewSchoolParticipants] = useState<number>(360);

  // Filtered list of schools
  const filteredSchools = schools.filter((sch) => {
    const districtMatch = selectedDistrictFilter === 'All' || sch.district === selectedDistrictFilter;
    const schoolMatch = selectedSchoolId === 'All' || sch.id === selectedSchoolId;
    const searchMatch = !searchQuery.trim() || 
      sch.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      sch.district.toLowerCase().includes(searchQuery.toLowerCase().trim());
    return districtMatch && schoolMatch && searchMatch;
  });

  // Calculate high-level metrics based on filtered schools & their deliveries
  const schoolIds = filteredSchools.map((s) => s.id);
  const filteredDeliveries = deliveries.filter((d) => {
    const isSchoolInFilteredList = schoolIds.includes(d.schoolId);
    const searchMatch = !searchQuery.trim() ||
      d.schoolName.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      d.supplier.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      d.delivery_status.toLowerCase().includes(searchQuery.toLowerCase().trim());
    return isSchoolInFilteredList && searchMatch;
  });

  const totalEnrolment = filteredSchools.reduce((sum, s) => sum + s.enrolment, 0);
  const totalParticipating = filteredSchools.reduce((sum, s) => sum + s.participating_children, 0);
  const coverageRate = totalEnrolment > 0 ? Math.round((totalParticipating / totalEnrolment) * 100) : 0;

  const totalLitres = filteredDeliveries.reduce((sum, d) => sum + d.litres_delivered, 0);
  const totalCost = filteredDeliveries.reduce((sum, d) => sum + d.total_cost, 0);

  // Average litres per child (cumulative in this recording batch)
  const litresPerChild = totalParticipating > 0 ? (totalLitres / totalParticipating).toFixed(2) : '0.00';
  
  // Delivery reliability = (Delivered + Delayed) / Total attempts
  const deliveryAttempts = filteredDeliveries.length;
  const successfulDeliveries = filteredDeliveries.filter((d) => d.delivery_status === 'Delivered' || d.delivery_status === 'Delayed').length;
  const reliabilityRate = deliveryAttempts > 0 ? Math.round((successfulDeliveries / deliveryAttempts) * 100) : 100;

  // Average cost per litre
  const avgCostPerLitre = totalLitres > 0 ? Math.round(totalCost / totalLitres) : 0;
  // Average cost per child in this pilot batch
  const avgCostPerChild = totalParticipating > 0 ? Math.round(totalCost / totalParticipating) : 0;

  // Handle registering a new school
  const handleAddSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchoolName.trim()) return;

    const newSch: School = {
      id: `sch-${Date.now()}`,
      name: newSchoolName,
      district: newSchoolDistrict,
      enrolment: newSchoolEnrolment,
      participating_children: newSchoolParticipants,
    };

    setSchools((prev) => [...prev, newSch]);
    if (showToast) {
      showToast(`Registered "${newSch.name}" (${newSch.district}) with ${newSch.participating_children}/${newSch.enrolment} pupils.`);
    }
    setNewSchoolName('');
    setShowAddSchool(false);
  };

  // Handle logging a new delivery
  const handleAddDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    const targetSchool = schools.find((s) => s.id === formSchoolId);
    if (!targetSchool) return;

    const newDel: MilkDelivery = {
      id: `del-${Date.now()}`,
      schoolId: formSchoolId,
      schoolName: targetSchool.name,
      date: formDate,
      litres_delivered: formStatus === 'Cancelled' ? 0 : formLitres,
      supplier: formSupplier || 'Local Certified Supplier',
      total_cost: formStatus === 'Cancelled' ? 0 : formCost,
      delivery_status: formStatus,
    };

    setDeliveries((prev) => [newDel, ...prev]);
    setFormSuccessMessage(`Successfully logged entry for ${targetSchool.name}!`);
    if (showToast) {
      if (formStatus === 'Cancelled') {
        showToast(`Logged Cancelled delivery for ${targetSchool.name} on ${formDate}.`);
      } else {
        showToast(`Logged ${formLitres}L milk shipment to ${targetSchool.name} (Status: ${formStatus}).`);
      }
    }
    setTimeout(() => setFormSuccessMessage(''), 4000);

    // Reset simple form bits
    setFormLitres(100);
    setFormSupplier('');
    setFormCost(200000);
  };

  return (
    <div className="space-y-8" id="school-milk-tracker">
      {/* Intro section */}
      <div className="bg-slate-50 border-l-4 border-blue-500 p-4 rounded-r-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-slate-800 text-sm">District School Milk Program Manager</h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Record daily milk deliveries, register participating schools, and monitor key execution metrics. High-surplus districts (e.g. Mbarara) can be contrasted against lower-consumption pilot districts (e.g. Lira).
          </p>
        </div>
        <button
          onClick={() => setShowAddSchool(!showAddSchool)}
          className="text-xs font-semibold bg-blue-600 text-white px-3.5 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm shrink-0 flex items-center gap-1.5 self-start md:self-auto"
        >
          <Plus className="h-3.5 w-3.5" />
          Register New School
        </button>
      </div>

      {/* Register New School Form Modal/Block */}
      {showAddSchool && (
        <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-200/60 shadow-inner animate-fadeIn">
          <h4 className="font-bold text-slate-900 text-sm mb-4 flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-blue-600" /> Register School in Milk Pilot Scheme
          </h4>
          <form onSubmit={handleAddSchool} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-end">
            <div>
              <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">School Name</label>
              <input
                type="text"
                placeholder="e.g. Lira Town Primary"
                value={newSchoolName}
                onChange={(e) => setNewSchoolName(e.target.value)}
                className="w-full bg-white border border-slate-300 text-slate-800 rounded px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">District</label>
              <select
                value={newSchoolDistrict}
                onChange={(e) => setNewSchoolDistrict(e.target.value)}
                className="w-full bg-white border border-slate-300 text-slate-800 rounded px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              >
                <option value="Lira">Lira (Lango)</option>
                <option value="Oyam">Oyam (Lango)</option>
                <option value="Mbarara">Mbarara (Ankole)</option>
                <option value="Kiruhura">Kiruhura (Ankole)</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">Total Enrolment</label>
              <input
                type="number"
                min="10"
                max="5000"
                value={newSchoolEnrolment}
                onChange={(e) => setNewSchoolEnrolment(Number(e.target.value))}
                className="w-full bg-white border border-slate-300 text-slate-800 rounded px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">Participating Children</label>
              <input
                type="number"
                min="0"
                max={newSchoolEnrolment}
                value={newSchoolParticipants}
                onChange={(e) => setNewSchoolParticipants(Number(e.target.value))}
                className="w-full bg-white border border-slate-300 text-slate-800 rounded px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-2 rounded transition"
              >
                Save School
              </button>
              <button
                type="button"
                onClick={() => setShowAddSchool(false)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs py-2 px-3 rounded transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter controls row */}
      <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Filter className="h-4 w-4" />
          <span>Filters:</span>
        </div>
        
        {/* District Filter */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-slate-400">District:</span>
          <select
            value={selectedDistrictFilter}
            onChange={(e) => {
              setSelectedDistrictFilter(e.target.value);
              setSelectedSchoolId('All'); // Reset school when district changes
            }}
            className="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded px-2 py-1 focus:outline-none"
          >
            <option value="All">All Districts</option>
            <option value="Lira">Lira</option>
            <option value="Oyam">Oyam</option>
            <option value="Mbarara">Mbarara</option>
          </select>
        </div>

        {/* School Filter */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-slate-400">School:</span>
          <select
            value={selectedSchoolId}
            onChange={(e) => setSelectedSchoolId(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded px-2 py-1 focus:outline-none max-w-[200px]"
          >
            <option value="All">All Schools</option>
            {schools
              .filter((s) => selectedDistrictFilter === 'All' || s.district === selectedDistrictFilter)
              .map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
          </select>
        </div>

        <span className="text-[11px] text-slate-400 ml-auto">
          Showing <strong>{filteredSchools.length}</strong> schools and <strong>{filteredDeliveries.length}</strong> recorded deliveries
        </span>
      </div>

      {/* Calculated KPIs Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-bold tracking-wider uppercase font-mono">Litres per Child</span>
            <Activity className="h-4 w-4 text-blue-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-slate-900">{litresPerChild}</span>
            <span className="text-xs text-slate-500 font-sans">Litres Total</span>
          </div>
          <p className="text-[10px] text-slate-500">
            Average cumulative milk supplied per registered child.
          </p>
        </div>

        {/* KPI 2 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-bold tracking-wider uppercase font-mono">Delivery Reliability</span>
            <Truck className="h-4 w-4 text-blue-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-slate-900">{reliabilityRate}%</span>
            <span className="text-xs text-slate-400 font-sans">Successful</span>
          </div>
          <p className="text-[10px] text-slate-500">
            Delivered/Delayed vs Cancelled logs. Target: &gt; 95%.
          </p>
        </div>

        {/* KPI 3 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-bold tracking-wider uppercase font-mono">Cost per Child</span>
            <DollarSign className="h-4 w-4 text-amber-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-slate-900">
              {avgCostPerChild.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500 font-mono">UGX</span>
          </div>
          <p className="text-[10px] text-slate-500">
            Cost per child relative to milk volume logged. Avg: {avgCostPerLitre} UGX/L.
          </p>
        </div>

        {/* KPI 4 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-bold tracking-wider uppercase font-mono">Pilot Coverage</span>
            <ShieldCheck className="h-4 w-4 text-purple-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-slate-900">{coverageRate}%</span>
            <span className="text-xs text-slate-400 font-sans">Enrolled</span>
          </div>
          <p className="text-[10px] text-slate-500">
            {totalParticipating.toLocaleString()} of {totalEnrolment.toLocaleString()} children participating.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Record Daily Delivery Form */}
        <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-bold text-slate-800 uppercase font-mono">Log Milk Delivery</h3>
              <p className="text-xs text-slate-500">Record a new supply delivery slip for active pilot schools.</p>
            </div>

            {formSuccessMessage && (
              <div className="mb-4 bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded p-2.5 flex items-center gap-2">
                <Check className="h-4 w-4 text-blue-600" />
                <span>{formSuccessMessage}</span>
              </div>
            )}

            <form onSubmit={handleAddDelivery} className="space-y-4 text-xs">
              {/* Select School */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Select School</label>
                <select
                  value={formSchoolId}
                  onChange={(e) => setFormSchoolId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  {schools.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.district})
                    </option>
                  ))}
                </select>
              </div>

              {/* Delivery Date */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Delivery Date</label>
                <input
                  type="date"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Status Selector */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Delivery Status</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Delivered', 'Delayed', 'Cancelled'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setFormStatus(status)}
                      className={`py-1.5 text-[11px] font-semibold border rounded transition ${
                        formStatus === status
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {formStatus !== 'Cancelled' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    {/* Litres Delivered */}
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Litres Delivered</label>
                      <input
                        type="number"
                        min="1"
                        max="1000"
                        value={formLitres}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setFormLitres(val);
                          // Auto calculate typical cost at 2000 UGX per litre
                          setFormCost(val * 2000);
                        }}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        required
                      />
                    </div>

                    {/* Total Cost in UGX */}
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Total Cost (UGX)</label>
                      <input
                        type="number"
                        min="0"
                        value={formCost}
                        onChange={(e) => setFormCost(Number(e.target.value))}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Supplier */}
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Supplier Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Lira Cooperative"
                      value={formSupplier}
                      onChange={(e) => setFormSupplier(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded font-bold transition shadow-sm mt-2 block"
              >
                Log Entry Slip
              </button>
            </form>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 text-[10px] text-slate-400 leading-relaxed italic">
            * Warning: Double-check all volume receipts against the supplier’s pasteurisation safety tag before committing logs.
          </div>
        </div>

        {/* Recent Delivery Log Table Column */}
        <div className="lg:col-span-8 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800 uppercase font-mono">Recent Delivery Receipts</h3>
                <p className="text-xs text-slate-500">Historical logs of milk supply shipments compiled in real time.</p>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                    <th className="pb-2">School</th>
                    <th className="pb-2">Date</th>
                    <th className="pb-2 text-right">Volume (L)</th>
                    <th className="pb-2 text-right">Cost (UGX)</th>
                    <th className="pb-2">Supplier</th>
                    <th className="pb-2 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDeliveries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400 italic">
                        No delivery logs match the current filters. Set filters to "All" or create an entry slip.
                      </td>
                    </tr>
                  ) : (
                    filteredDeliveries.map((del) => (
                      <tr key={del.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-2.5 font-medium text-slate-800">{del.schoolName}</td>
                        <td className="py-2.5 text-slate-500 font-mono whitespace-nowrap">{del.date}</td>
                        <td className="py-2.5 text-right font-semibold text-slate-700">
                          {del.delivery_status === 'Cancelled' ? '0' : del.litres_delivered} L
                        </td>
                        <td className="py-2.5 text-right text-slate-600 font-mono">
                          {del.delivery_status === 'Cancelled' ? '-' : del.total_cost.toLocaleString()}
                        </td>
                        <td className="py-2.5 text-slate-600 truncate max-w-[120px]">{del.supplier}</td>
                        <td className="py-2.5 text-center">
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                              del.delivery_status === 'Delivered'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                : del.delivery_status === 'Delayed'
                                ? 'bg-amber-50 text-amber-700 border border-amber-100'
                                : 'bg-rose-50 text-rose-700 border border-rose-100'
                            }`}
                          >
                            {del.delivery_status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 12-Week Pilot Evaluation Status */}
          <div className="mt-6 pt-6 border-t border-slate-200">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono mb-3">
              12-Week Pilot Metrics Tracker (Evaluation Status)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="bg-slate-50 p-3 rounded border border-slate-100 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-mono block">SERVED RATE</span>
                <span className="text-sm font-bold text-slate-800">89.5%</span>
                <span className="text-[9px] text-slate-500 block">Enrolled Children</span>
              </div>
              <div className="bg-slate-50 p-3 rounded border border-slate-100 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-mono block">SERVINGS / WK</span>
                <span className="text-sm font-bold text-slate-800">2.6 cups</span>
                <span className="text-[9px] text-slate-500 block">Average / Child</span>
              </div>
              <div className="bg-slate-50 p-3 rounded border border-slate-100 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-mono block">SUCCESS RATE</span>
                <span className="text-sm font-bold text-slate-800">94.8%</span>
                <span className="text-[9px] text-slate-500 block">Delivery Reliability</span>
              </div>
              <div className="bg-slate-50 p-3 rounded border border-slate-100 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-mono block">COST / SERVING</span>
                <span className="text-sm font-bold text-slate-800">480 UGX</span>
                <span className="text-[9px] text-slate-500 block">Excluding Logistics</span>
              </div>
              <div className="bg-slate-50 p-3 rounded border border-slate-100 text-center space-y-1 col-span-2 sm:col-span-1">
                <span className="text-[10px] text-slate-400 font-mono block">FOOD SAFETY</span>
                <span className="text-sm font-bold text-emerald-600">0 Incident</span>
                <span className="text-[9px] text-slate-500 block">Spoilage Audited</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-3 italic leading-relaxed">
              * Note: Comprehensive outcome trends such as Height-for-Age (stunting resolution) and general PLE pass rates require longer, carefully controlled scientific study, and are not attributed to short pilot outcomes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
