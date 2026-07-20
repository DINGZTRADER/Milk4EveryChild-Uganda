/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Region {
  name: string;
  estimated_consumption_min: number; // in litres/year
  estimated_consumption_max: number; // in litres/year
  estimate_year: number;
  source: string;
  colorHex: string; // Theme color based on gap
}

export interface School {
  id: string;
  name: string;
  district: string;
  enrolment: number;
  participating_children: number;
}

export interface MilkDelivery {
  id: string;
  schoolId: string; // References School.id
  schoolName: string;
  date: string;
  litres_delivered: number;
  supplier: string;
  total_cost: number; // in UGX
  delivery_status: 'Delivered' | 'Delayed' | 'Cancelled';
}

export interface SupplyDemandListing {
  id: string;
  type: 'supply' | 'demand';
  entity_name: string;
  location: string; // District name
  quantity: number; // Litres per day
  indicative_price: number; // UGX per litre
  delivery_capacity: string; // e.g. "Can deliver within 15km", "Pickup only"
  cooling_storage: 'Available' | 'Not Available' | 'Need Assistance';
  contact: string;
}

export interface OutcomeObservation {
  district: string;
  region: string;
  indicator: 'Stunting Rate' | 'Poverty Index' | 'School Attendance' | 'PLE Exam Pass Rate';
  value: number; // percentage value
  milk_consumption_avg: number; // estimated district milk consumption litres/year
  reporting_period: string;
  source: string;
}

export interface AgeBandMetrics {
  ageBand: '0-5 (Preschool)' | '6-12 (Primary)' | '13-17 (Adolescent)';
  malnutritionRate: number; // percentage
  enrolmentRate: number; // percentage
  dropoutRate: number; // percentage
  nutritionSource: string; // e.g. "Home-Based / Parent Purchased", "School Feeding Program"
  sampleSize: number;
}

export interface HouseholdNutritionTrack {
  id: string;
  householdHead: string;
  district: string;
  subCounty: string;
  preschoolersCount: number; // 0-5 yr
  schoolAgeCount: number; // 6-17 yr
  nutritionAccessStatus: 'Secure' | 'Moderate Access' | 'Vulnerable' | 'Severe Deficit';
  milkIntakeLitresPerMonth: number;
  hasSchoolDropout: boolean;
  dropoutReason?: string;
  lastCheckedDate: string;
  notes?: string;
}

