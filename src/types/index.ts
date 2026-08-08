/** The twelve verticals Main Street AI serves. */
export const INDUSTRIES = [
  'restaurants',
  'salons',
  'clinics',
  'hotels',
  'dentists',
  'gyms',
  'real-estate',
  'lawyers',
  'car-dealers',
  'coaches',
  'construction',
  'retail',
] as const;

export type IndustrySlug = (typeof INDUSTRIES)[number];

export interface Business {
  id: string;
  name: string;
  industry: IndustrySlug;
  city: string;
}

export interface Lead {
  id: string;
  businessId: string;
  source: 'website' | 'chat' | 'voice' | 'whatsapp' | 'form';
  status: 'new' | 'contacted' | 'booked' | 'lost';
  createdAt: string;
}
