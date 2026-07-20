/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Milk, Activity, BarChart3, RefreshCw, Layers, Menu, X, Download, Share2, Check, Search, Home } from 'lucide-react';
import { initialRegions, initialSchools, initialDeliveries, initialListings, initialOutcomes, initialAgeBands, initialHouseholds } from './data/seedData';
import { Region, School, MilkDelivery, SupplyDemandListing, OutcomeObservation, AgeBandMetrics, HouseholdNutritionTrack } from './types';
import DashboardTab from './components/DashboardTab';
import TrackerTab from './components/TrackerTab';
import MatchingTab from './components/MatchingTab';
import ComparisonTab from './components/ComparisonTab';
import HouseholdTab from './components/HouseholdTab';

type TabID = 'dashboard' | 'tracker' | 'matching' | 'comparison' | 'household';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabID>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Clear search query when tab changes to avoid misleading empty states in other tabs
  useEffect(() => {
    setSearchQuery('');
  }, [activeTab]);

  // Load and manage data state with LocalStorage persistence
  const [regions, setRegions] = useState<Region[]>(() => {
    const saved = localStorage.getItem('ug_regions');
    return saved ? JSON.parse(saved) : initialRegions;
  });

  const [schools, setSchools] = useState<School[]>(() => {
    const saved = localStorage.getItem('ug_schools');
    return saved ? JSON.parse(saved) : initialSchools;
  });

  const [deliveries, setDeliveries] = useState<MilkDelivery[]>(() => {
    const saved = localStorage.getItem('ug_deliveries');
    return saved ? JSON.parse(saved) : initialDeliveries;
  });

  const [listings, setListings] = useState<SupplyDemandListing[]>(() => {
    const saved = localStorage.getItem('ug_listings');
    return saved ? JSON.parse(saved) : initialListings;
  });

  const [outcomes, setOutcomes] = useState<OutcomeObservation[]>(() => {
    const saved = localStorage.getItem('ug_outcomes');
    return saved ? JSON.parse(saved) : initialOutcomes;
  });

  const [ageBands, setAgeBands] = useState<AgeBandMetrics[]>(() => {
    const saved = localStorage.getItem('ug_agebands');
    return saved ? JSON.parse(saved) : initialAgeBands;
  });

  const [households, setHouseholds] = useState<HouseholdNutritionTrack[]>(() => {
    const saved = localStorage.getItem('ug_households');
    return saved ? JSON.parse(saved) : initialHouseholds;
  });

  // Save states to local storage on changes
  useEffect(() => {
    localStorage.setItem('ug_regions', JSON.stringify(regions));
  }, [regions]);

  useEffect(() => {
    localStorage.setItem('ug_schools', JSON.stringify(schools));
  }, [schools]);

  useEffect(() => {
    localStorage.setItem('ug_deliveries', JSON.stringify(deliveries));
  }, [deliveries]);

  useEffect(() => {
    localStorage.setItem('ug_listings', JSON.stringify(listings));
  }, [listings]);

  useEffect(() => {
    localStorage.setItem('ug_outcomes', JSON.stringify(outcomes));
  }, [outcomes]);

  useEffect(() => {
    localStorage.setItem('ug_agebands', JSON.stringify(ageBands));
  }, [ageBands]);

  useEffect(() => {
    localStorage.setItem('ug_households', JSON.stringify(households));
  }, [households]);

  // Handle resetting state back to defaults
  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset all recorded logs and marketplace entries back to default pilot values?')) {
      localStorage.removeItem('ug_regions');
      localStorage.removeItem('ug_schools');
      localStorage.removeItem('ug_deliveries');
      localStorage.removeItem('ug_listings');
      localStorage.removeItem('ug_outcomes');
      localStorage.removeItem('ug_agebands');
      localStorage.removeItem('ug_households');
      
      setRegions(initialRegions);
      setSchools(initialSchools);
      setDeliveries(initialDeliveries);
      setListings(initialListings);
      setOutcomes(initialOutcomes);
      setAgeBands(initialAgeBands);
      setHouseholds(initialHouseholds);

      showToast(`Database reset! Wiped custom entries & restored defaults: ${initialSchools.length} schools, ${initialDeliveries.length} deliveries, and ${initialListings.length} market registry posts.`);
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500); // slightly longer duration to let user read granular messages comfortably
  };

  // Exploit Data (Download current tab's active dataset as JSON)
  const handleExportData = () => {
    let datasetName = '';
    let dataToExport: any = null;
    let recordsCount = 0;

    if (activeTab === 'dashboard') {
      datasetName = 'regions_consumption_gap';
      dataToExport = regions;
      recordsCount = regions.length;
    } else if (activeTab === 'tracker') {
      datasetName = 'school_milk_deliveries';
      dataToExport = { schools, deliveries };
      recordsCount = schools.length + deliveries.length;
    } else if (activeTab === 'matching') {
      datasetName = 'milk_supply_demand_registry';
      dataToExport = listings;
      recordsCount = listings.length;
    } else if (activeTab === 'comparison') {
      datasetName = 'district_nutrition_outcomes';
      dataToExport = outcomes;
      recordsCount = outcomes.length;
    } else if (activeTab === 'household') {
      datasetName = 'household_nutrition_tracking';
      dataToExport = households;
      recordsCount = households.length;
    }

    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(dataToExport, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `uganda_child_nutrition_${datasetName}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    showToast(`Successfully compiled and downloaded ${recordsCount} records to "uganda_child_nutrition_${datasetName}.json"!`);
  };

  // Share Report (Copies the link and prompts a nice feedback notification)
  const handleShareReport = () => {
    const currentUrl = window.location.href;
    navigator.clipboard.writeText(currentUrl).then(() => {
      showToast(`Link copied to clipboard! Shared view: "${breadcrumbs.page}" (${breadcrumbs.section}).`);
    }).catch(() => {
      showToast(`Unable to copy link automatically. Please share this URL: ${currentUrl}`);
    });
  };

  // Breadcrumbs text helper
  const getBreadcrumbs = () => {
    switch (activeTab) {
      case 'dashboard':
        return { section: 'Dashboard', page: 'Regional Nutrition Overview' };
      case 'tracker':
        return { section: 'Tracker', page: 'School Milk Programme' };
      case 'matching':
        return { section: 'Marketplace', page: 'Supply & Demand Registry' };
      case 'comparison':
        return { section: 'Evidence', page: 'Analytical Framework & Comparison' };
      case 'household':
        return { section: 'Household', page: 'Age Bands & Home Nutrition' };
    }
  };

  // Search input placeholder helper
  const getSearchPlaceholder = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Filter region (e.g. Lango)...';
      case 'tracker':
        return 'Filter school or district...';
      case 'matching':
        return 'Filter listings or contacts...';
      case 'comparison':
        return 'Filter district...';
      case 'household':
        return 'Filter household head, district, or sub-county...';
      default:
        return 'Search & filter active view...';
    }
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex flex-col md:flex-row font-sans text-slate-800" id="app-root">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl border border-slate-700 flex items-center gap-2 animate-fadeIn text-xs font-semibold">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#1e293b] flex flex-col shrink-0 border-r border-slate-800" id="sidebar">
        {/* Branding Area */}
        <div className="p-6 border-b border-slate-700/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 text-white rounded-lg shadow-md">
              <Milk className="h-5 w-5" />
            </div>
            <h1 className="text-white font-bold text-sm leading-tight uppercase tracking-wider">
              Uganda Child<br />
              <span className="text-blue-400 font-bold">Nutrition Access</span>
            </h1>
          </div>
          
          {/* Mobile hamburger toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Sidebar Nav Links */}
        <nav className={`flex-1 py-4 space-y-1 ${isMobileMenuOpen ? 'block' : 'hidden md:block'}`} id="sidebar-nav">
          {/* Nav Item 1 */}
          <button
            onClick={() => {
              setActiveTab('dashboard');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full text-left px-6 py-3.5 flex items-center gap-3 transition-all duration-150 ${
              activeTab === 'dashboard'
                ? 'bg-blue-600/20 border-l-4 border-blue-500 text-white font-medium'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`}
          >
            <Layers className={`h-4 w-4 ${activeTab === 'dashboard' ? 'text-blue-400' : 'opacity-60'}`} />
            <span className="text-xs font-semibold">Nutrition Gap Dashboard</span>
          </button>

          {/* Nav Item 2 */}
          <button
            onClick={() => {
              setActiveTab('tracker');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full text-left px-6 py-3.5 flex items-center gap-3 transition-all duration-150 ${
              activeTab === 'tracker'
                ? 'bg-blue-600/20 border-l-4 border-blue-500 text-white font-medium'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`}
          >
            <Activity className={`h-4 w-4 ${activeTab === 'tracker' ? 'text-blue-400' : 'opacity-60'}`} />
            <span className="text-xs font-semibold">School Milk Tracker</span>
          </button>

          {/* Nav Item 3 */}
          <button
            onClick={() => {
              setActiveTab('matching');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full text-left px-6 py-3.5 flex items-center gap-3 transition-all duration-150 ${
              activeTab === 'matching'
                ? 'bg-blue-600/20 border-l-4 border-blue-500 text-white font-medium'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`}
          >
            <Milk className={`h-4 w-4 ${activeTab === 'matching' ? 'text-blue-400' : 'opacity-60'}`} />
            <span className="text-xs font-semibold">Supply & Demand Match</span>
          </button>

          {/* Nav Item 4 */}
          <button
            onClick={() => {
              setActiveTab('comparison');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full text-left px-6 py-3.5 flex items-center gap-3 transition-all duration-150 ${
              activeTab === 'comparison'
                ? 'bg-blue-600/20 border-l-4 border-blue-500 text-white font-medium'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`}
          >
            <BarChart3 className={`h-4 w-4 ${activeTab === 'comparison' ? 'text-blue-400' : 'opacity-60'}`} />
            <span className="text-xs font-semibold">Evidence & Comparison</span>
          </button>

          {/* Nav Item 5 */}
          <button
            onClick={() => {
              setActiveTab('household');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full text-left px-6 py-3.5 flex items-center gap-3 transition-all duration-150 ${
              activeTab === 'household'
                ? 'bg-blue-600/20 border-l-4 border-blue-500 text-white font-medium'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`}
          >
            <Home className={`h-4 w-4 ${activeTab === 'household' ? 'text-blue-400' : 'opacity-60'}`} />
            <span className="text-xs font-semibold">Household & Age Bands</span>
          </button>
        </nav>

        {/* Sidebar Info Banner */}
        <div className={`p-6 mt-auto border-t border-slate-700/50 ${isMobileMenuOpen ? 'block' : 'hidden md:block'}`} id="sidebar-footer">
          <div className="bg-slate-800/50 p-4 rounded-lg space-y-3">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Data Sources</div>
              <p className="text-[11px] text-slate-300 leading-relaxed font-mono">
                UDHS 2022 / FAO Estimates<br />
                Uganda DDA Stats 2024
              </p>
            </div>
            <div className="pt-2 border-t border-slate-700/50 flex justify-between items-center text-[10px] text-slate-400">
              <span>Reset Database:</span>
              <button
                onClick={handleResetData}
                className="p-1 hover:text-rose-400 hover:bg-slate-700 rounded transition"
                title="Reset Database to Defaults"
              >
                <RefreshCw className="h-3.5 w-3.5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Viewport */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden" id="main-viewport">
        
        {/* Top Header */}
        <header className="h-auto md:h-16 bg-white border-b border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between px-6 py-4 md:py-0 gap-4 shrink-0 shadow-sm" id="top-header">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs md:text-sm">
            <span className="text-slate-400">{breadcrumbs.section}</span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-slate-700 uppercase tracking-wide font-mono">
              {breadcrumbs.page}
            </span>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80" id="header-search-container">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder={getSearchPlaceholder()}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-9 pr-8 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white transition"
              id="top-header-search"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600 transition"
                title="Clear filter"
                id="clear-search-button"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleExportData}
              className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-4 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded shadow-sm hover:bg-blue-700 transition"
              title="Download current dataset as JSON"
            >
              <Download className="h-3.5 w-3.5" />
              <span>EXPLOIT DATA</span>
            </button>
            <button
              onClick={handleShareReport}
              className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-4 py-1.5 border border-slate-200 text-slate-600 text-xs font-semibold rounded bg-white hover:bg-slate-50 transition"
              title="Copy public report link"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>SHARE REPORT</span>
            </button>
          </div>
        </header>

        {/* Content Area - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8" id="main-content-scroll">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Active Component Render */}
            {activeTab === 'dashboard' && <DashboardTab regions={regions} searchQuery={searchQuery} />}
            {activeTab === 'tracker' && (
              <TrackerTab
                schools={schools}
                setSchools={setSchools}
                deliveries={deliveries}
                setDeliveries={setDeliveries}
                searchQuery={searchQuery}
                showToast={showToast}
              />
            )}
            {activeTab === 'matching' && (
              <MatchingTab
                listings={listings}
                setListings={setListings}
                searchQuery={searchQuery}
                showToast={showToast}
              />
            )}
            {activeTab === 'comparison' && <ComparisonTab outcomes={outcomes} searchQuery={searchQuery} />}
            {activeTab === 'household' && (
              <HouseholdTab
                households={households}
                setHouseholds={setHouseholds}
                ageBands={ageBands}
                searchQuery={searchQuery}
                showToast={showToast}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 py-4 text-center text-slate-400 text-[11px] shrink-0" id="footer">
          <p>© 2026 Uganda Child Nutrition & Milk Access Platform. All Rights Reserved. Compliant with Uganda Data Protection Requirements.</p>
        </footer>
      </div>
    </div>
  );
}

