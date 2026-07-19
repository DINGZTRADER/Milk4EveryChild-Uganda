/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SupplyDemandListing } from '../types';
import { Plus, Tag, HelpCircle, Phone, Landmark, Snowflake, ShieldAlert, Sparkles, Sliders, Truck, Info, Compass, Award, X, ShieldCheck, Activity, Calendar, Users } from 'lucide-react';

interface MatchingTabProps {
  listings: SupplyDemandListing[];
  setListings: React.Dispatch<React.SetStateAction<SupplyDemandListing[]>>;
  searchQuery: string;
  showToast?: (message: string) => void;
}

interface SupplierDetails {
  certificationStatus: string;
  certificationCode: string;
  certificationAuthority: string;
  certificationColor: string;
  reliabilityScore: string;
  onTimeRate: string;
  qualityPassRate: string;
  totalVolumeDelivered: string;
  farmerGroupSize: number;
  aboutText: string;
  averageTempDeviation: string;
  lastInspectedDate: string;
  complianceRating: string;
}

const getSupplierDetails = (lst: SupplyDemandListing): SupplierDetails => {
  if (lst.id === 'lst-1') {
    return {
      certificationStatus: 'DDA Grade A Premium License',
      certificationCode: 'DDA/QA/2026-081A',
      certificationAuthority: 'Dairy Development Authority (DDA) Uganda',
      certificationColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      reliabilityScore: '99.2%',
      onTimeRate: '98.8%',
      qualityPassRate: '100%',
      totalVolumeDelivered: '245,000 Litres',
      farmerGroupSize: 142,
      aboutText: 'A union of dairy cooperatives in Southwestern Uganda utilizing state-of-the-art bulk storage and computerized flash-chillers. They supply high-grade raw and pasteurized milk for school nutrition programs in Ankole and Central sub-regions with strict hygiene checks.',
      averageTempDeviation: '< 3.8°C (Excellent cold-chain)',
      lastInspectedDate: '2026-05-12',
      complianceRating: 'Class I (Exemplary)',
    };
  } else if (lst.id === 'lst-2') {
    return {
      certificationStatus: 'Certified Standard Q-Mark',
      certificationCode: 'UNBS/QM-77402',
      certificationAuthority: 'Uganda National Bureau of Standards',
      certificationColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      reliabilityScore: '94.6%',
      onTimeRate: '92.5%',
      qualityPassRate: '98.9%',
      totalVolumeDelivered: '41,200 Litres',
      farmerGroupSize: 48,
      aboutText: 'Lira District Dairy Association represents active smallholder farmers in Lango. They run a centralized collection hub to combine daily production and supply to institutions. They are actively expanding refrigeration capabilities.',
      averageTempDeviation: '< 4.5°C (Well-managed cooling)',
      lastInspectedDate: '2026-06-03',
      complianceRating: 'Class II (Standard)',
    };
  } else if (lst.id === 'lst-3') {
    return {
      certificationStatus: 'Pending Certification (In Progress)',
      certificationCode: 'DDA/REG-PEND/2026',
      certificationAuthority: 'Dairy Development Authority (DDA)',
      certificationColor: 'bg-amber-50 text-amber-800 border-amber-200',
      reliabilityScore: '88.5%',
      onTimeRate: '86.0%',
      qualityPassRate: '95.2%',
      totalVolumeDelivered: '12,500 Litres',
      farmerGroupSize: 22,
      aboutText: 'Oyam Dairy Cooperative operates in rural sub-counties. They collect fresh milk directly from family farms on a daily basis. Currently undergoing cold storage upgrade support programs from FAO to improve shelf-life.',
      averageTempDeviation: 'Ambient transit (Needs cold storage support)',
      lastInspectedDate: '2026-02-28',
      complianceRating: 'Class III (Conditional)',
    };
  } else if (lst.id === 'lst-4') {
    return {
      certificationStatus: 'DDA Grade A Premium License',
      certificationCode: 'DDA/QA/2025-021B',
      certificationAuthority: 'Dairy Development Authority (DDA) Uganda',
      certificationColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      reliabilityScore: '98.7%',
      onTimeRate: '97.4%',
      qualityPassRate: '100%',
      totalVolumeDelivered: '580,000 Litres',
      farmerGroupSize: 310,
      aboutText: 'One of the largest pastoralist cooperatives in Kiruhura. Delivering bulk milk with high-capacity road tankers directly to central processing facilities, packaging plants, and large boarding school networks.',
      averageTempDeviation: '< 3.5°C (Perfect cold-chain)',
      lastInspectedDate: '2026-07-02',
      complianceRating: 'Class I (Exemplary)',
    };
  }

  // Fallbacks for any new/user-added listings or demand requests
  if (lst.type === 'supply') {
    return {
      certificationStatus: 'Certified Standard Q-Mark',
      certificationCode: 'UNBS/QM-NEW-2026',
      certificationAuthority: 'Uganda National Bureau of Standards / DDA',
      certificationColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      reliabilityScore: '95.0%',
      onTimeRate: '94.2%',
      qualityPassRate: '98.5%',
      totalVolumeDelivered: `${(lst.quantity * 10).toLocaleString()} Litres (Est)`,
      farmerGroupSize: Math.floor(lst.quantity / 20) + 5,
      aboutText: `A registered milk supply vendor active in ${lst.location} District. Dedicated to reliable school delivery and high standards of hygiene during collection and transport.`,
      averageTempDeviation: lst.cooling_storage === 'Available' ? '< 4.0°C (Reliable)' : 'Variable (Ambient)',
      lastInspectedDate: '2026-06-15',
      complianceRating: 'Class II (Standard)',
    };
  } else {
    // Demand requests (schools/clinics)
    return {
      certificationStatus: 'MoES Registered School',
      certificationCode: 'MOES/EMIS-SCH-REG',
      certificationAuthority: 'Ministry of Education and Sports, Uganda',
      certificationColor: 'bg-blue-50 text-blue-800 border-blue-200',
      reliabilityScore: '100% (Prompt Payment)',
      onTimeRate: '100% (Clean reception)',
      qualityPassRate: 'Ready to receive',
      totalVolumeDelivered: 'Consuming regularly',
      farmerGroupSize: 1,
      aboutText: `${lst.entity_name} is an active educational institution seeking high-protein milk supplementation to combat child stunting rates, boost classroom concentration, and improve school attendance rates.`,
      averageTempDeviation: 'Equipped to store milk safely',
      lastInspectedDate: '2026-05-10',
      complianceRating: 'Approved Education Partner',
    };
  }
};

export default function MatchingTab({ listings, setListings, searchQuery, showToast }: MatchingTabProps) {
  const [filterType, setFilterType] = useState<'all' | 'supply' | 'demand'>('all');
  const [filterLocation, setFilterLocation] = useState<string>('All');

  // New Listing Form State
  const [showAddListing, setShowAddListing] = useState<boolean>(false);
  const [formType, setFormType] = useState<'supply' | 'demand'>('supply');
  const [formEntityName, setFormEntityName] = useState<string>('');
  const [formLocation, setFormLocation] = useState<string>('Lira');
  const [formQuantity, setFormQuantity] = useState<number>(200);
  const [formPrice, setFormPrice] = useState<number>(1800);
  const [formCapacity, setFormCapacity] = useState<string>('');
  const [formCooling, setFormCooling] = useState<SupplyDemandListing['cooling_storage']>('Available');
  const [formContact, setFormContact] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [selectedListingForModal, setSelectedListingForModal] = useState<SupplyDemandListing | null>(null);

  // Extract unique locations for filtering
  const locations = ['All', ...Array.from(new Set(listings.map((l) => l.location)))];

  // Filter listings
  const filteredListings = listings.filter((l) => {
    const matchesType = filterType === 'all' || l.type === filterType;
    const matchesLocation = filterLocation === 'All' || l.location === filterLocation;
    const matchesSearch = !searchQuery.trim() || 
      l.entity_name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      l.location.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      l.contact.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      (l.delivery_capacity && l.delivery_capacity.toLowerCase().includes(searchQuery.toLowerCase().trim()));
    return matchesType && matchesLocation && matchesSearch;
  });

  const handleAddListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEntityName.trim() || !formContact.trim()) return;

    const newListing: SupplyDemandListing = {
      id: `lst-${Date.now()}`,
      type: formType,
      entity_name: formEntityName,
      location: formLocation,
      quantity: formQuantity,
      indicative_price: formPrice,
      delivery_capacity: formCapacity || (formType === 'supply' ? 'Delivery is negotiable' : 'Needs local delivery'),
      cooling_storage: formCooling,
      contact: formContact,
    };

    setListings((prev) => [newListing, ...prev]);
    setFormEntityName('');
    setFormContact('');
    setFormCapacity('');
    setShowAddListing(false);
    setSuccessMsg('Your listing was published successfully to the Uganda Milk Market registry!');
    if (showToast) {
      showToast(`Published ${formType === 'supply' ? 'Supply' : 'Demand'} post: ${formQuantity}L for "${newListing.entity_name}" at ${formPrice} UGX/L.`);
    }
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  // Custom analysis of barriers per selected district
  // "This could reveal whether the principal barrier in each district is production, affordability, transport, refrigeration, procurement, or household awareness."
  const getDistrictBarrierAnalysis = (district: string) => {
    if (district === 'Mbarara' || district === 'Kiruhura' || district === 'Western') {
      return {
        title: 'Western Milk Hub (e.g. Ankole Region)',
        bottleneck: 'Transport Logistics & Procurement Funding',
        level: 'Low Production Deficit / High Logistical Deficit',
        color: 'border-emerald-200 bg-emerald-50 text-emerald-800',
        textColor: 'text-emerald-900',
        desc: 'Production is highly abundant (surplus) and raw dairy prices are low (1,400 - 1,600 UGX/L). The primary obstacles are the cost of long-distance refrigerated transport and school procurement budgets (funding milk purchases for all children consistently).',
        points: ['Surplus production available', 'Affordability is the key barrier for rural buyers', 'Transport logistics to non-dairy districts is needed'],
      };
    } else if (district === 'Lira' || district === 'Oyam' || district === 'Lango' || district === 'Northern') {
      return {
        title: 'Northern/Lango Pilot Districts',
        bottleneck: 'Refrigeration, Cold-Chain & Local Production Volume',
        level: 'High Production Deficit / Critical Infrastructure Deficit',
        color: 'border-amber-200 bg-amber-50 text-amber-800',
        textColor: 'text-amber-900',
        desc: 'Local dairy output is seasonally constrained and prices are high (2,200 - 2,400 UGX/L). Schools are ready to buy, but there is severe shortage of cooling equipment/refrigerated storage at collection points, meaning local milk spoils before safe distribution can be organised.',
        points: ['High indicative prices limit general household access', 'Lack of village-level storage/coolers is a key physical bottleneck', 'Local supply is heavily reliant on expensive central imports'],
      };
    } else {
      return {
        title: 'Cross-District Baseline Indicators',
        bottleneck: 'Cold-Chain Refrigeration & Safe Procurement Audits',
        level: 'Systemic Coordination Bottleneck',
        color: 'border-slate-200 bg-slate-50 text-slate-800',
        textColor: 'text-slate-900',
        desc: 'Generally, the barrier to milk security in Uganda is not a macro-level shortage of milk, but rather the distribution network. Connecting the cold-chain surplus of the Southwest to schools in the North and East is the key systemic challenge.',
        points: ['Pasteurisation capacity is centralized', 'Smallholder farmer cooperatives lack cooling tanks', 'School procurement transparency is critical for donor backing'],
      };
    }
  };

  const selectedBarrierAnalysis = getDistrictBarrierAnalysis(filterLocation);

  return (
    <div className="space-y-8" id="milk-matching-registry">
      {/* Intro block */}
      <div className="bg-slate-50 border-l-4 border-blue-500 p-4 rounded-r-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-slate-800 text-sm">Milk Supply & Institutional Demand Registry</h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            A matching platform helping local schools, clinics, and district planners find available dairy surpluses. Connecting smallholder cooperatives directly with institutional buyers reduces costs and eliminates middleman margins.
          </p>
        </div>
        <button
          onClick={() => setShowAddListing(!showAddListing)}
          className="text-xs font-semibold bg-blue-600 text-white px-3.5 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm shrink-0 flex items-center gap-1.5 self-start md:self-auto"
        >
          <Plus className="h-3.5 w-3.5" />
          Publish Supply / Demand Post
        </button>
      </div>

      {successMsg && (
        <div className="bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded-lg p-3 flex items-center gap-2 animate-fadeIn">
          <Sparkles className="h-5 w-5 text-blue-600" />
          <span className="font-medium">{successMsg}</span>
        </div>
      )}

      {/* Publish Listing Form */}
      {showAddListing && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-md animate-fadeIn">
          <h4 className="font-bold text-slate-900 text-sm mb-4">Create Market Registry Listing</h4>
          <form onSubmit={handleAddListing} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Type selector */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Listing Type</label>
                <select
                  value={formType}
                  onChange={(e) => {
                    const typeVal = e.target.value as 'supply' | 'demand';
                    setFormType(typeVal);
                    // Default price estimates based on type
                    setFormPrice(typeVal === 'supply' ? 1500 : 2000);
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="supply">Supply (Available Milk from Farmer / Co-op)</option>
                  <option value="demand">Demand (Quantity Requested by School / Health Centre)</option>
                </select>
              </div>

              {/* Entity Name */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Organization / Entity Name</label>
                <input
                  type="text"
                  placeholder="e.g. Lira Central Union"
                  value={formEntityName}
                  onChange={(e) => setFormEntityName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Location (District) */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">District Location</label>
                <select
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="Lira">Lira</option>
                  <option value="Oyam">Oyam</option>
                  <option value="Mbarara">Mbarara</option>
                  <option value="Kiruhura">Kiruhura</option>
                  <option value="Gulu">Gulu</option>
                  <option value="Yumbe">Yumbe</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Quantity */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Quantity ({formType === 'supply' ? 'Available' : 'Required'} Litres/Day)
                </label>
                <input
                  type="number"
                  min="1"
                  max="100000"
                  value={formQuantity}
                  onChange={(e) => setFormQuantity(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Indicative Price */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Indicative Price (UGX/Litre)</label>
                <input
                  type="number"
                  min="1"
                  value={formPrice}
                  onChange={(e) => setFormPrice(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Cooling availability */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Refrigeration / Cooling Unit</label>
                <select
                  value={formCooling}
                  onChange={(e) => setFormCooling(e.target.value as SupplyDemandListing['cooling_storage'])}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="Available">Available On Site</option>
                  <option value="Not Available">Not Available</option>
                  <option value="Need Assistance">Needs Cooling Unit Assistance</option>
                </select>
              </div>

              {/* Contact Info */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Contact Phone Number</label>
                <input
                  type="text"
                  placeholder="e.g. +256 701 ..."
                  value={formContact}
                  onChange={(e) => setFormContact(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Delivery Capacity */}
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Delivery Capacity / Logistical Notes</label>
              <input
                type="text"
                placeholder="e.g. We have a motorcycle driver who can deliver within Oyam district by 8am"
                value={formCapacity}
                onChange={(e) => setFormCapacity(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddListing(false)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-4 rounded font-semibold transition"
              >
                Discard
              </button>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-5 rounded font-bold transition shadow"
              >
                Publish Listing
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Body Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Marketplace Listings Board Column (Left) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            
            {/* Header and filters */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-b border-slate-100 pb-4 mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800 uppercase font-mono">Market Registry Board</h3>
                <p className="text-xs text-slate-500">Live listings posted by cooperatives and schools.</p>
              </div>

              {/* Filters */}
              <div className="flex items-center gap-2">
                <Sliders className="h-4 w-4 text-slate-400" />
                <div className="inline-flex rounded-md shadow-sm">
                  <button
                    onClick={() => setFilterType('all')}
                    className={`px-3 py-1 text-xs font-medium rounded-l-md border ${
                      filterType === 'all'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilterType('supply')}
                    className={`px-3 py-1 text-xs font-medium border-t border-b ${
                      filterType === 'supply'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Supply
                  </button>
                  <button
                    onClick={() => setFilterType('demand')}
                    className={`px-3 py-1 text-xs font-medium rounded-r-md border ${
                      filterType === 'demand'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Demand
                  </button>
                </div>
              </div>
            </div>

            {/* List entries */}
            <div className="space-y-4">
              {filteredListings.length === 0 ? (
                <div className="py-12 text-center text-slate-400 italic text-xs">
                  No listings fit the current type and location selection. Try resetting filters.
                </div>
              ) : (
                filteredListings.map((lst) => (
                  <div
                    key={lst.id}
                    className={`border rounded-xl p-4 transition hover:shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                      lst.type === 'supply'
                        ? 'border-sky-100 bg-sky-50/10 hover:border-sky-200'
                        : 'border-blue-100 bg-blue-50/10 hover:border-blue-200'
                    }`}
                  >
                    {/* Visual details */}
                    <div className="space-y-2 max-w-xl">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            lst.type === 'supply'
                              ? 'bg-sky-100 text-sky-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {lst.type === 'supply' ? 'Supply Offer' : 'Demand Request'}
                        </span>
                        <span className="text-xs font-bold text-slate-800">{lst.entity_name}</span>
                        <span className="text-[10px] bg-slate-100 text-slate-600 border border-slate-200 px-1.5 py-0.5 rounded font-mono">
                          {lst.location} District
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        <strong className="text-slate-800">{lst.quantity.toLocaleString()} L / Day</strong> @{' '}
                        <strong className="text-slate-900">{lst.indicative_price.toLocaleString()} UGX / L</strong>
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-slate-500">
                        <span className="flex items-center gap-1">
                          <Truck className="h-3 w-3 text-slate-400 shrink-0" />
                          <span>Logistics: {lst.delivery_capacity}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Snowflake className="h-3 w-3 text-slate-400 shrink-0" />
                          <span>Cooling: {lst.cooling_storage}</span>
                        </span>
                      </div>
                    </div>

                    {/* Action contacts block */}
                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center border-t md:border-t-0 border-slate-100 pt-3 md:pt-0 shrink-0 gap-3">
                      <div className="text-left md:text-right">
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">
                          Contact Direct
                        </span>
                        <span className="text-xs font-bold text-slate-800 flex items-center gap-1 mt-0.5 font-mono">
                          <Phone className="h-3 w-3 text-blue-600" />
                          {lst.contact}
                        </span>
                      </div>
                      <button
                        onClick={() => setSelectedListingForModal(lst)}
                        className={`text-[11px] font-bold px-3 py-1.5 rounded-lg border transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                          lst.type === 'supply'
                            ? 'bg-sky-50 border-sky-200 text-sky-800 hover:bg-sky-100'
                            : 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100'
                        }`}
                        title="Inspect full certification standards & historic delivery compliance reports"
                      >
                        <Award className="h-3.5 w-3.5 shrink-0" />
                        <span>Inspect Profile</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        </div>

        {/* Barriers and Bottlenecks Identifier Panel (Right) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
            <div>
              <span className="text-[11px] font-mono font-bold tracking-wider text-rose-600 uppercase flex items-center gap-1">
                <Compass className="h-4.5 w-4.5" /> Regional Barrier Diagnosis
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1">District Dairy Bottlenecks</h3>
              <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                Our database automatically synthesizes supply rates, transport logistics capacity, and raw pricing trends to identify structural milk access barriers.
              </p>
            </div>

            {/* Filter by district location for custom analysis */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase block font-mono">Select District to Diagnose</label>
              <select
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded p-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="All">All Regions (General Summary)</option>
                <option value="Lira">Lira / Oyam (Lango Sub-region)</option>
                <option value="Mbarara">Mbarara / Kiruhura (Ankole Sub-region)</option>
              </select>
            </div>

            {/* Render Selected District Analysis */}
            <div className={`border rounded-lg p-4 space-y-3 ${selectedBarrierAnalysis.color}`}>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wide opacity-80 font-mono">Region Context</h4>
                <p className={`text-sm font-bold mt-0.5 ${selectedBarrierAnalysis.textColor}`}>
                  {selectedBarrierAnalysis.title}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wide opacity-80 font-mono">Primary Structural Bottleneck</h4>
                <p className="text-xs font-semibold text-rose-700 mt-0.5">
                  {selectedBarrierAnalysis.bottleneck}
                </p>
              </div>

              <div className="text-xs leading-relaxed space-y-2 opacity-95">
                <p>{selectedBarrierAnalysis.desc}</p>
                
                <div className="border-t border-slate-200/50 pt-2 space-y-1">
                  <h5 className="font-bold text-[10px] uppercase">Key Observations:</h5>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                    {selectedBarrierAnalysis.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* General Policy Insight box */}
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-[11px] text-slate-600 leading-relaxed">
              <div className="flex gap-2">
                <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-800">Policy Recommendation:</strong>
                  <p className="mt-0.5">
                    Subsidizing refrigerated tankers for rural cooperatives in Ankole is more cost-effective than attempting to boost high-cost dry-season dairy production in Lango.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Detail Modal for active selection */}
      {selectedListingForModal && (() => {
        const details = getSupplierDetails(selectedListingForModal);
        return (
          <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in" id="supplier-detail-modal">
            <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden transform transition-all animate-scale-up">
              
              {/* Modal Top Header */}
              <div className={`p-6 border-b text-white flex justify-between items-start ${
                selectedListingForModal.type === 'supply'
                  ? 'bg-gradient-to-r from-sky-700 to-blue-800'
                  : 'bg-gradient-to-r from-blue-700 to-indigo-800'
              }`}>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold tracking-wider uppercase bg-white/20 px-2 py-0.5 rounded-full font-mono">
                      Uganda Milk Market Registry
                    </span>
                    <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full font-mono font-semibold">
                      ID: {selectedListingForModal.id}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-sans mt-2 text-white">
                    {selectedListingForModal.entity_name}
                  </h3>
                  <p className="text-xs text-white/80 mt-1 flex items-center gap-1">
                    <Compass className="h-3 w-3" />
                    <span>Based in {selectedListingForModal.location} District, Uganda</span>
                  </p>
                </div>
                <button
                  onClick={() => setSelectedListingForModal(null)}
                  className="bg-white/10 hover:bg-white/20 text-white rounded-full p-1.5 transition cursor-pointer"
                  title="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
                
                {/* 1. Status Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Certification status box */}
                  <div className="border border-slate-200 rounded-xl p-4 space-y-2.5 bg-slate-50/50">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block font-mono">
                      Official Certification Standards
                    </span>
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-slate-900 block leading-tight">
                          {details.certificationStatus}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 block mt-0.5">
                          Code: {details.certificationCode}
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5 leading-normal">
                          Authority: {details.certificationAuthority}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Compliance audit box */}
                  <div className="border border-slate-200 rounded-xl p-4 space-y-2.5 bg-slate-50/50">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block font-mono">
                      Compliance Rating & Audits
                    </span>
                    <div className="flex items-start gap-2">
                      <Award className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-slate-900 block leading-tight">
                          {details.complianceRating}
                        </span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">
                          Last Audit Date: <strong className="font-semibold">{details.lastInspectedDate}</strong>
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5 leading-normal">
                          Approved Temperature deviation limits.
                        </span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* 2. Historic Delivery Reliability Metrics (Scorecards) */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block font-mono tracking-wider">
                    Historic Quality & Delivery Reliability Indicators
                  </span>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    
                    <div className="bg-blue-50/30 border border-blue-100 rounded-lg p-3 text-center space-y-1">
                      <span className="text-[10px] font-medium text-slate-500 block leading-none">Reliability Score</span>
                      <strong className="text-lg font-bold text-blue-700 block font-mono leading-none pt-1">
                        {details.reliabilityScore}
                      </strong>
                      <span className="text-[9px] text-slate-400 block">Overall Score</span>
                    </div>

                    <div className="bg-sky-50/30 border border-sky-100 rounded-lg p-3 text-center space-y-1">
                      <span className="text-[10px] font-medium text-slate-500 block leading-none">On-Time Rate</span>
                      <strong className="text-lg font-bold text-sky-700 block font-mono leading-none pt-1">
                        {details.onTimeRate}
                      </strong>
                      <span className="text-[9px] text-slate-400 block">Schedule adherence</span>
                    </div>

                    <div className="bg-emerald-50/30 border border-emerald-100 rounded-lg p-3 text-center space-y-1">
                      <span className="text-[10px] font-medium text-slate-500 block leading-none">Quality Pass Rate</span>
                      <strong className="text-lg font-bold text-emerald-700 block font-mono leading-none pt-1">
                        {details.qualityPassRate}
                      </strong>
                      <span className="text-[9px] text-slate-400 block">Bacterial/acid checks</span>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center space-y-1">
                      <span className="text-[10px] font-medium text-slate-500 block leading-none">Total Volume</span>
                      <strong className="text-sm font-bold text-slate-700 block font-mono leading-none pt-1.5 pb-0.5">
                        {details.totalVolumeDelivered}
                      </strong>
                      <span className="text-[9px] text-slate-400 block">Cumulative history</span>
                    </div>

                  </div>
                </div>

                {/* 3. Detailed Profile / Narrative */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
                  <h4 className="text-xs font-bold uppercase text-slate-600 font-mono flex items-center gap-1">
                    <Info className="h-3.5 w-3.5 text-blue-600" />
                    Supplier Profile Background
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {details.aboutText}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 pt-3 border-t border-slate-200/60 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-slate-400" />
                      <span>Cooperative Group: <strong>{details.farmerGroupSize}</strong> active farmers</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Activity className="h-3.5 w-3.5 text-slate-400" />
                      <span>Cold Chain Status: <strong>{details.averageTempDeviation}</strong></span>
                    </span>
                  </div>
                </div>

                {/* 4. Active Listing Summary parameters */}
                <div className="border border-slate-100 bg-slate-50/30 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Active Capacity Offer</span>
                    <strong className="text-sm text-slate-800">{selectedListingForModal.quantity.toLocaleString()} Litres / Day</strong>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Indicative Unit Price</span>
                    <strong className="text-sm text-slate-800">{selectedListingForModal.indicative_price.toLocaleString()} UGX / Litre</strong>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Cooling / Chilling</span>
                    <strong className="text-sm text-slate-800">{selectedListingForModal.cooling_storage}</strong>
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="bg-slate-50 p-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-blue-600" />
                  <span>Call directly at: <strong>{selectedListingForModal.contact}</strong></span>
                </span>
                
                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(selectedListingForModal.contact);
                      if (showToast) {
                        showToast(`Cooperative contact "${selectedListingForModal.contact}" copied to clipboard!`);
                      }
                    }}
                    className="flex-1 sm:flex-none text-xs font-bold px-4 py-2 bg-white text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition cursor-pointer"
                  >
                    Copy Phone Contact
                  </button>
                  <button
                    onClick={() => setSelectedListingForModal(null)}
                    className="flex-1 sm:flex-none text-xs font-bold px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer shadow-sm"
                  >
                    Close Profile
                  </button>
                </div>
              </div>

            </div>
          </div>
        );
      })()}
    </div>
  );
}
