/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Region, School, MilkDelivery, SupplyDemandListing, OutcomeObservation, AgeBandMetrics, HouseholdNutritionTrack } from '../types';

export const BENCHMARK_200_LITRES = 200; // annual litres per capita benchmark (FAO / WHO)

export const initialRegions: Region[] = [
  {
    name: 'Lango',
    estimated_consumption_min: 16,
    estimated_consumption_max: 20,
    estimate_year: 2024,
    source: 'Uganda Dairy Development Authority (DDA) Regional Statistics',
    colorHex: '#f59e0b', // Amber/orange representing moderate-high gap
  },
  {
    name: 'Acholi',
    estimated_consumption_min: 25,
    estimated_consumption_max: 35,
    estimate_year: 2024,
    source: 'Uganda Dairy Development Authority (DDA) Regional Statistics',
    colorHex: '#fbbf24', // Amber representing moderate gap
  },
  {
    name: 'Ankole',
    estimated_consumption_min: 160,
    estimated_consumption_max: 170,
    estimate_year: 2023,
    source: 'DDA & Southwest Dairy Cooperatives Review',
    colorHex: '#10b981', // Emerald/green representing close to benchmark
  },
  {
    name: 'Central',
    estimated_consumption_min: 60,
    estimated_consumption_max: 75,
    estimate_year: 2023,
    source: 'Uganda National Household Survey (UNHS)',
    colorHex: '#84cc16', // Lime green representing intermediate gap
  },
  {
    name: 'Karamoja',
    estimated_consumption_min: 40,
    estimated_consumption_max: 50,
    estimate_year: 2024,
    source: 'UNICEF Uganda Nutrition & Food Security Assessment',
    colorHex: '#fca5a5', // Light red representing higher gap / seasonal availability
  },
  {
    name: 'West Nile',
    estimated_consumption_min: 12,
    estimated_consumption_max: 18,
    estimate_year: 2024,
    source: 'UNHS & Regional Health Surveys',
    colorHex: '#ef4444', // Red representing high gap
  },
  {
    name: 'Eastern',
    estimated_consumption_min: 20,
    estimated_consumption_max: 30,
    estimate_year: 2024,
    source: 'Uganda Bureau of Statistics (UBOS) Agricultural Census',
    colorHex: '#f97316', // Orange representing high gap
  },
];

export const initialSchools: School[] = [
  // Pilot Schools in Lira (Lango Sub-region, Lower Milk Consumption)
  { id: 'sch-1', name: 'Lira Primary School', district: 'Lira', enrolment: 420, participating_children: 380 },
  { id: 'sch-2', name: 'Adyel Primary School', district: 'Lira', enrolment: 560, participating_children: 510 },
  { id: 'sch-3', name: 'Ngetta Primary School', district: 'Lira', enrolment: 310, participating_children: 290 },
  { id: 'sch-4', name: 'Ojwina Primary School', district: 'Lira', enrolment: 480, participating_children: 400 },
  { id: 'sch-5', name: 'Loro Primary School', district: 'Oyam', enrolment: 350, participating_children: 310 },

  // Pilot Schools in Mbarara (Ankole Sub-region, Higher Milk Consumption)
  { id: 'sch-6', name: 'Mbarara Municipal School', district: 'Mbarara', enrolment: 600, participating_children: 580 },
  { id: 'sch-7', name: 'Kakoba Primary School', district: 'Mbarara', enrolment: 450, participating_children: 410 },
  { id: 'sch-8', name: 'Ruti Primary School', district: 'Mbarara', enrolment: 380, participating_children: 360 },
  { id: 'sch-9', name: 'St. Helen Primary School', district: 'Mbarara', enrolment: 320, participating_children: 320 },
  { id: 'sch-10', name: 'Biharwe Primary School', district: 'Mbarara', enrolment: 500, participating_children: 450 },
];

export const initialDeliveries: MilkDelivery[] = [
  // Week 1 Lira Primary School Deliveries
  {
    id: 'del-1',
    schoolId: 'sch-1',
    schoolName: 'Lira Primary School',
    date: '2026-07-13',
    litres_delivered: 95,
    supplier: 'Lira Dairy Cooperative',
    total_cost: 237500, // 2500 UGX/litre
    delivery_status: 'Delivered',
  },
  {
    id: 'del-2',
    schoolId: 'sch-1',
    schoolName: 'Lira Primary School',
    date: '2026-07-15',
    litres_delivered: 95,
    supplier: 'Lira Dairy Cooperative',
    total_cost: 237500,
    delivery_status: 'Delivered',
  },
  {
    id: 'del-3',
    schoolId: 'sch-1',
    schoolName: 'Lira Primary School',
    date: '2026-07-17',
    litres_delivered: 0,
    supplier: 'Lira Dairy Cooperative',
    total_cost: 0,
    delivery_status: 'Cancelled', // E.g. due to heavy rain / transport issue
  },
  // Week 1 Mbarara Municipal School Deliveries
  {
    id: 'del-4',
    schoolId: 'sch-6',
    schoolName: 'Mbarara Municipal School',
    date: '2026-07-13',
    litres_delivered: 145,
    supplier: 'Ankole Farmers Union',
    total_cost: 261000, // 1800 UGX/litre (Lower price in Southwest surplus area)
    delivery_status: 'Delivered',
  },
  {
    id: 'del-5',
    schoolId: 'sch-6',
    schoolName: 'Mbarara Municipal School',
    date: '2026-07-14',
    litres_delivered: 145,
    supplier: 'Ankole Farmers Union',
    total_cost: 261000,
    delivery_status: 'Delivered',
  },
  {
    id: 'del-6',
    schoolId: 'sch-6',
    schoolName: 'Mbarara Municipal School',
    date: '2026-07-15',
    litres_delivered: 140,
    supplier: 'Ankole Farmers Union',
    total_cost: 252000,
    delivery_status: 'Delayed', // Delivered late but successfully received
  },
  {
    id: 'del-7',
    schoolId: 'sch-6',
    schoolName: 'Mbarara Municipal School',
    date: '2026-07-16',
    litres_delivered: 145,
    supplier: 'Ankole Farmers Union',
    total_cost: 261000,
    delivery_status: 'Delivered',
  },
  {
    id: 'del-8',
    schoolId: 'sch-6',
    schoolName: 'Mbarara Municipal School',
    date: '2026-07-17',
    litres_delivered: 145,
    supplier: 'Ankole Farmers Union',
    total_cost: 261000,
    delivery_status: 'Delivered',
  },
  // Week 1 Adyel Primary School Deliveries
  {
    id: 'del-9',
    schoolId: 'sch-2',
    schoolName: 'Adyel Primary School',
    date: '2026-07-13',
    litres_delivered: 125,
    supplier: 'Lira Dairy Cooperative',
    total_cost: 312500,
    delivery_status: 'Delivered',
  },
  {
    id: 'del-10',
    schoolId: 'sch-2',
    schoolName: 'Adyel Primary School',
    date: '2026-07-15',
    litres_delivered: 125,
    supplier: 'Lira Dairy Cooperative',
    total_cost: 312500,
    delivery_status: 'Delivered',
  },
];

export const initialListings: SupplyDemandListing[] = [
  // Supply listings from surplus regions like Ankole/Central
  {
    id: 'lst-1',
    type: 'supply',
    entity_name: 'Ankole Dairy Cooperative Society',
    location: 'Mbarara',
    quantity: 5000,
    indicative_price: 1500,
    delivery_capacity: 'Equipped with cold-chain tankers (up to 200km)',
    cooling_storage: 'Available',
    contact: '+256 701 555021',
  },
  {
    id: 'lst-2',
    type: 'supply',
    entity_name: 'Lira Dairy Hub & Farmers Association',
    location: 'Lira',
    quantity: 800,
    indicative_price: 2200,
    delivery_capacity: 'Local delivery within 20km via motorcycles',
    cooling_storage: 'Available',
    contact: '+256 772 444109',
  },
  {
    id: 'lst-3',
    type: 'supply',
    entity_name: 'Oyam Dairy Cooperative',
    location: 'Oyam',
    quantity: 350,
    indicative_price: 2300,
    delivery_capacity: 'Requires pickup',
    cooling_storage: 'Not Available',
    contact: '+256 751 333882',
  },
  {
    id: 'lst-4',
    type: 'supply',
    entity_name: 'Banyankole Pastoralist Cooperative',
    location: 'Kiruhura',
    quantity: 12000,
    indicative_price: 1400,
    delivery_capacity: 'Refrigerated transit available for bulk orders',
    cooling_storage: 'Available',
    contact: '+256 782 111903',
  },

  // Demand listings from schools or health centres
  {
    id: 'lst-5',
    type: 'demand',
    entity_name: 'Ojwina Primary School',
    location: 'Lira',
    quantity: 100,
    indicative_price: 2000,
    delivery_capacity: 'Needs delivery to school premises (Mondays & Wednesdays)',
    cooling_storage: 'Not Available',
    contact: '+256 703 888771',
  },
  {
    id: 'lst-6',
    type: 'demand',
    entity_name: 'Ngetta Health Centre III Pediatric Ward',
    location: 'Lira',
    quantity: 50,
    indicative_price: 2200,
    delivery_capacity: 'Requires delivery twice a week with temperature check',
    cooling_storage: 'Available',
    contact: '+256 774 121543',
  },
  {
    id: 'lst-7',
    type: 'demand',
    entity_name: 'Biharwe Primary School',
    location: 'Mbarara',
    quantity: 115,
    indicative_price: 1600,
    delivery_capacity: 'Requires delivery on schooldays by 7:30 AM',
    cooling_storage: 'Available',
    contact: '+256 752 999111',
  },
  {
    id: 'lst-8',
    type: 'demand',
    entity_name: 'Loro Primary School',
    location: 'Oyam',
    quantity: 80,
    indicative_price: 1800,
    delivery_capacity: 'Needs school-gate delivery',
    cooling_storage: 'Not Available',
    contact: '+256 781 666442',
  },
];

export const initialOutcomes: OutcomeObservation[] = [
  // Lira district indicator observations
  {
    district: 'Lira',
    region: 'Lango',
    indicator: 'Stunting Rate',
    value: 29.5, // % stunting among children under 5
    milk_consumption_avg: 18,
    reporting_period: '2023 Survey',
    source: 'Uganda Demographic and Health Survey (UDHS) 2022-2023',
  },
  {
    district: 'Lira',
    region: 'Lango',
    indicator: 'Poverty Index',
    value: 32.1, // % poverty head count
    milk_consumption_avg: 18,
    reporting_period: '2022/23 Census',
    source: 'Uganda Bureau of Statistics (UBOS) Poverty Maps',
  },
  {
    district: 'Lira',
    region: 'Lango',
    indicator: 'School Attendance',
    value: 78.4, // average school attendance rate %
    milk_consumption_avg: 18,
    reporting_period: '2023 Academic Year',
    source: 'Ministry of Education & Sports EMIS Database',
  },
  {
    district: 'Lira',
    region: 'Lango',
    indicator: 'PLE Exam Pass Rate',
    value: 84.2, // Division 1-3 pass rate in Primary Leaving Examinations %
    milk_consumption_avg: 18,
    reporting_period: '2023 PLE Results',
    source: 'UNEB (Uganda National Examinations Board) Reports',
  },

  // Mbarara district indicator observations
  {
    district: 'Mbarara',
    region: 'Ankole',
    indicator: 'Stunting Rate',
    value: 18.2, // % stunting
    milk_consumption_avg: 165,
    reporting_period: '2023 Survey',
    source: 'Uganda Demographic and Health Survey (UDHS) 2022-2023',
  },
  {
    district: 'Mbarara',
    region: 'Ankole',
    indicator: 'Poverty Index',
    value: 12.4, // % poverty
    milk_consumption_avg: 165,
    reporting_period: '2022/23 Census',
    source: 'Uganda Bureau of Statistics (UBOS) Poverty Maps',
  },
  {
    district: 'Mbarara',
    region: 'Ankole',
    indicator: 'School Attendance',
    value: 91.5, // school attendance %
    milk_consumption_avg: 165,
    reporting_period: '2023 Academic Year',
    source: 'Ministry of Education & Sports EMIS Database',
  },
  {
    district: 'Mbarara',
    region: 'Ankole',
    indicator: 'PLE Exam Pass Rate',
    value: 94.8, // PLE pass rate %
    milk_consumption_avg: 165,
    reporting_period: '2023 PLE Results',
    source: 'UNEB Reports',
  },

  // Gulu district (Acholi region)
  {
    district: 'Gulu',
    region: 'Acholi',
    indicator: 'Stunting Rate',
    value: 26.8,
    milk_consumption_avg: 30,
    reporting_period: '2023 Survey',
    source: 'UDHS 2022-23',
  },
  {
    district: 'Gulu',
    region: 'Acholi',
    indicator: 'Poverty Index',
    value: 36.4,
    milk_consumption_avg: 30,
    reporting_period: '2022/23 Census',
    source: 'UBOS Poverty Maps',
  },
  {
    district: 'Gulu',
    region: 'Acholi',
    indicator: 'School Attendance',
    value: 81.2,
    milk_consumption_avg: 30,
    reporting_period: '2023 Academic Year',
    source: 'MoES EMIS',
  },
  {
    district: 'Gulu',
    region: 'Acholi',
    indicator: 'PLE Exam Pass Rate',
    value: 82.5,
    milk_consumption_avg: 30,
    reporting_period: '2023 PLE Results',
    source: 'UNEB Reports',
  },

  // Yumbe district (West Nile region)
  {
    district: 'Yumbe',
    region: 'West Nile',
    indicator: 'Stunting Rate',
    value: 33.4,
    milk_consumption_avg: 15,
    reporting_period: '2023 Survey',
    source: 'UDHS 2022-23',
  },
  {
    district: 'Yumbe',
    region: 'West Nile',
    indicator: 'Poverty Index',
    value: 42.8,
    milk_consumption_avg: 15,
    reporting_period: '2022/23 Census',
    source: 'UBOS Poverty Maps',
  },
  {
    district: 'Yumbe',
    region: 'West Nile',
    indicator: 'School Attendance',
    value: 71.3,
    milk_consumption_avg: 15,
    reporting_period: '2023 Academic Year',
    source: 'MoES EMIS',
  },
  {
    district: 'Yumbe',
    region: 'West Nile',
    indicator: 'PLE Exam Pass Rate',
    value: 75.1,
    milk_consumption_avg: 15,
    reporting_period: '2023 PLE Results',
    source: 'UNEB Reports',
  },
];

export const initialAgeBands: AgeBandMetrics[] = [
  {
    ageBand: '0-5 (Preschool)',
    malnutritionRate: 26.0,
    enrolmentRate: 0.0, // Pre-primary enrollment is very low/not tracked systematically
    dropoutRate: 0.0, // N/A
    nutritionSource: 'Home-Based / Parental Provisions (High Vulnerability)',
    sampleSize: 1250,
  },
  {
    ageBand: '6-12 (Primary)',
    malnutritionRate: 14.2,
    enrolmentRate: 91.5,
    dropoutRate: 6.8, // Dropout rate linked to school lunch deficits
    nutritionSource: 'School Milk & Porridge Programs (Active Support)',
    sampleSize: 2400,
  },
  {
    ageBand: '13-17 (Adolescent)',
    malnutritionRate: 9.5,
    enrolmentRate: 38.4, // Drop in enrollment for secondary level
    dropoutRate: 14.5, // High dropout rate (especially females)
    nutritionSource: 'Home/Boarding School Feeding (Moderate Security)',
    sampleSize: 1850,
  },
];

export const initialHouseholds: HouseholdNutritionTrack[] = [
  {
    id: 'hh-1',
    householdHead: 'Florence Akello',
    district: 'Lira',
    subCounty: 'Ojwina',
    preschoolersCount: 2,
    schoolAgeCount: 3,
    nutritionAccessStatus: 'Severe Deficit',
    milkIntakeLitresPerMonth: 4,
    hasSchoolDropout: true,
    dropoutReason: 'Unable to provide mid-day meal fees; child stayed home due to lethargy.',
    lastCheckedDate: '2026-07-15',
    notes: 'Florence indicates milk is too expensive (2500 UGX/L). Children show signs of micro-nutrient deficiencies.',
  },
  {
    id: 'hh-2',
    householdHead: 'John Okello',
    district: 'Lira',
    subCounty: 'Ngetta',
    preschoolersCount: 1,
    schoolAgeCount: 2,
    nutritionAccessStatus: 'Vulnerable',
    milkIntakeLitresPerMonth: 8,
    hasSchoolDropout: false,
    lastCheckedDate: '2026-07-16',
    notes: 'Accesses milk occasionally through local dairy cooperative discounts.',
  },
  {
    id: 'hh-3',
    householdHead: 'Grace Kembabazi',
    district: 'Mbarara',
    subCounty: 'Biharwe',
    preschoolersCount: 1,
    schoolAgeCount: 4,
    nutritionAccessStatus: 'Secure',
    milkIntakeLitresPerMonth: 35,
    hasSchoolDropout: false,
    lastCheckedDate: '2026-07-12',
    notes: 'Active dairy farming household. Children consume fresh farm milk daily.',
  },
  {
    id: 'hh-4',
    householdHead: 'David Opio',
    district: 'Oyam',
    subCounty: 'Loro',
    preschoolersCount: 3,
    schoolAgeCount: 2,
    nutritionAccessStatus: 'Severe Deficit',
    milkIntakeLitresPerMonth: 2,
    hasSchoolDropout: true,
    dropoutReason: 'High stunting in 4-year-old child; oldest school-going child dropped out to assist at home.',
    lastCheckedDate: '2026-07-18',
    notes: 'Household income extremely constrained. Relies on subsistence farming.',
  },
  {
    id: 'hh-5',
    householdHead: 'Sarah Beatrice Namara',
    district: 'Mbarara',
    subCounty: 'Kakoba',
    preschoolersCount: 2,
    schoolAgeCount: 1,
    nutritionAccessStatus: 'Moderate Access',
    milkIntakeLitresPerMonth: 18,
    hasSchoolDropout: false,
    lastCheckedDate: '2026-07-14',
    notes: 'Buys milk from local vendors but scaling down due to milk price increases.',
  },
  {
    id: 'hh-6',
    householdHead: 'Denis Anywar',
    district: 'Gulu',
    subCounty: 'Bardege',
    preschoolersCount: 2,
    schoolAgeCount: 3,
    nutritionAccessStatus: 'Vulnerable',
    milkIntakeLitresPerMonth: 6,
    hasSchoolDropout: true,
    dropoutReason: 'Frequent illness and lack of morning breakfast led to school dropout.',
    lastCheckedDate: '2026-07-17',
    notes: 'Preschoolers (ages 2 and 4) are currently showing moderate stunting. Mother seeking nutritional support.',
  },
];

