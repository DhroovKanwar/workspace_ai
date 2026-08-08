import type { LucideIcon } from 'lucide-react';
import {
  BedDouble,
  Car,
  Dumbbell,
  HardHat,
  Home,
  Landmark,
  Scissors,
  ShoppingBag,
  Smile,
  Stethoscope,
  Target,
  Utensils,
} from 'lucide-react';
import type { IndustrySlug } from '@/types';

/** Per-industry brand + demo content driving every live widget. */
export interface IndustryConfig {
  brand: {
    primary: string;
    soft: string;
    onPrimary: string;
    gradient: [string, string];
    icon: LucideIcon;
  };
  site: {
    tagline: string;
    services: string[];
    cta: string;
  };
  /** Used by the Before/After narrative. */
  scenario: {
    customer: string;
    request: string;
    slot: string;
  };
  bookingLabel: string;
  dashboard: {
    bookings: number;
    revenue: number;
    leads: number;
    missedCalls: number;
    messages: number;
    avgTicket: number;
    week: number[];
  };
  voice: {
    caller: string;
    number: string;
    lines: { speaker: 'caller' | 'ai'; text: string }[];
  };
  bookingConfirm: string;
  intents: {
    greeting: string;
    price: string;
    hours: string;
    services: string;
    thanks: string;
    fallback: string;
  };
}

export const INDUSTRY_CONFIG: Record<IndustrySlug, IndustryConfig> = {
  salons: {
    brand: {
      primary: '#c25e8a',
      soft: 'rgba(194,94,138,0.14)',
      onPrimary: '#fff5f9',
      gradient: ['#1c1418', '#8f3f5e'],
      icon: Scissors,
    },
    site: {
      tagline: 'Balayage, cuts, and glow — booked in seconds.',
      services: ['Balayage', 'Precision cut', 'Glow facial'],
      cta: 'Book an appointment',
    },
    scenario: { customer: 'Jess', request: 'a balayage', slot: 'Thursday 10 a.m.' },
    bookingLabel: 'appointment',
    dashboard: {
      bookings: 142,
      revenue: 19880,
      leads: 236,
      missedCalls: 4,
      messages: 1612,
      avgTicket: 140,
      week: [18, 22, 20, 24, 26, 18, 14],
    },
    voice: {
      caller: 'Dana',
      number: '(555) 019-4451',
      lines: [
        { speaker: 'caller', text: 'Hi, do you have anything this week for a balayage?' },
        {
          speaker: 'ai',
          text: 'Hi Dana! Maya has a Thursday 10 a.m. opening — want me to hold it?',
        },
        { speaker: 'caller', text: 'That works. What does it run?' },
        { speaker: 'ai', text: 'Balayage starts at $180. Should I confirm Thursday 10 a.m.?' },
        { speaker: 'caller', text: 'Yes, please!' },
        { speaker: 'ai', text: 'Done — confirmed with a reminder text. See you Thursday!' },
      ],
    },
    bookingConfirm: 'Confirmed — Thursday 10 a.m. with Maya. A reminder text is on its way.',
    intents: {
      greeting:
        "Hi! You've reached Lumière Studio — I can check openings, prices, or book you in right now.",
      price: 'Balayage starts at $180, cuts at $70, and facials at $95. Want me to book one?',
      hours: "We're open Tue–Sat, 9 a.m.–7 p.m. — but I can book you anytime, day or night.",
      services: 'We do balayage, precision cuts, and glow facials. Want a slot this week?',
      thanks: 'Anytime! If you need anything, I’m here 24/7.',
      fallback:
        "I can get you booked in seconds — just tell me what you'd like and when works for you.",
    },
  },
  restaurants: {
    brand: {
      primary: '#c05b3e',
      soft: 'rgba(192,91,62,0.14)',
      onPrimary: '#fff7f2',
      gradient: ['#1b1412', '#8f3f2b'],
      icon: Utensils,
    },
    site: {
      tagline: 'Wood-fired pasta, tables that stay booked.',
      services: ['Chef’s tasting menu', 'Private dining', 'Sunday brunch'],
      cta: 'Reserve a table',
    },
    scenario: { customer: 'Dan', request: 'a table for two', slot: 'Friday 7 p.m.' },
    bookingLabel: 'reservation',
    dashboard: {
      bookings: 318,
      revenue: 20670,
      leads: 512,
      missedCalls: 6,
      messages: 2840,
      avgTicket: 65,
      week: [44, 52, 47, 58, 61, 38, 18],
    },
    voice: {
      caller: 'Dana',
      number: '(555) 022-7788',
      lines: [
        { speaker: 'caller', text: 'Hi, do you have a table for two tonight around 7?' },
        { speaker: 'ai', text: 'We have a window table at 7. Shall I lock it in for you, Dana?' },
        { speaker: 'caller', text: 'Yes. Any vegan options?' },
        {
          speaker: 'ai',
          text: 'Our chef’s vegan tasting menu is a favorite. Noted for your table.',
        },
        { speaker: 'caller', text: 'Perfect, thank you!' },
        { speaker: 'ai', text: 'All set — Friday 7 p.m., window table. See you tonight!' },
      ],
    },
    bookingConfirm: 'Reserved — Friday 7 p.m., window table for two. Confirmation text sent.',
    intents: {
      greeting: "Hi! You've reached Osteria Rosa — I can book tables or check tonight's specials.",
      price: 'The tasting menu is $68 per person. Brunch is $32. Want a table?',
      hours: 'We serve dinner 5–10 p.m., brunch weekends. But I can take reservations any hour.',
      services: 'Tasting menu, private dining, and Sunday brunch. When should I book you?',
      thanks: 'Grazie! If you need anything, I’m here.',
      fallback: 'I can grab you a table in seconds — tell me the night and how many.',
    },
  },
  clinics: {
    brand: {
      primary: '#2f9e77',
      soft: 'rgba(47,158,119,0.14)',
      onPrimary: '#f2fbf7',
      gradient: ['#0f1916', '#1d6f52'],
      icon: Stethoscope,
    },
    site: {
      tagline: 'Same-day visits, scheduled in seconds.',
      services: ['New-patient physical', 'Same-day sick visit', 'Annual wellness'],
      cta: 'Book a visit',
    },
    scenario: { customer: 'Priya', request: 'a new-patient physical', slot: 'Tuesday 9:30 a.m.' },
    bookingLabel: 'visit',
    dashboard: {
      bookings: 96,
      revenue: 17280,
      leads: 154,
      missedCalls: 5,
      messages: 980,
      avgTicket: 180,
      week: [12, 15, 13, 16, 18, 11, 11],
    },
    voice: {
      caller: 'Marcus',
      number: '(555) 031-2098',
      lines: [
        { speaker: 'caller', text: 'I’d like to schedule a new-patient physical.' },
        {
          speaker: 'ai',
          text: 'Absolutely, Marcus. Dr. Cole has Tuesday 9:30 a.m. open. Shall I book it?',
        },
        { speaker: 'caller', text: 'Yes — I don’t have insurance yet.' },
        {
          speaker: 'ai',
          text: 'No problem — new patients can pay self-pay. I’ll email the price list.',
        },
        { speaker: 'caller', text: 'Perfect. Book it.' },
        { speaker: 'ai', text: 'Done — Tuesday 9:30 a.m. with Dr. Cole. Confirmation sent.' },
      ],
    },
    bookingConfirm: 'Booked — Tuesday 9:30 a.m. with Dr. Cole. Confirmation and prep details sent.',
    intents: {
      greeting: 'Hi! You’ve reached Meridian Health — I can schedule visits or answer questions.',
      price: 'New-patient physicals are $180 self-pay. I can email our full price list.',
      hours: 'We’re open Mon–Fri, 8 a.m.–5 p.m. — but I can book any time.',
      services: 'We do new-patient physicals, same-day sick visits, and wellness exams.',
      thanks: 'Take care — I’m here if you need anything.',
      fallback: 'I can get you scheduled in seconds — what works for you?',
    },
  },
  dentists: {
    brand: {
      primary: '#2f7db8',
      soft: 'rgba(47,125,184,0.14)',
      onPrimary: '#f2f8fc',
      gradient: ['#0f1a22', '#22547f'],
      icon: Smile,
    },
    site: {
      tagline: 'Emergency slots filled, smiles scheduled.',
      services: ['Emergency same-day', 'Cleanings', 'Whitening'],
      cta: 'Book a cleaning',
    },
    scenario: { customer: 'Leo', request: 'an emergency visit', slot: 'Today 4:30 p.m.' },
    bookingLabel: 'appointment',
    dashboard: {
      bookings: 121,
      revenue: 26620,
      leads: 198,
      missedCalls: 3,
      messages: 1340,
      avgTicket: 220,
      week: [15, 17, 19, 18, 21, 12, 19],
    },
    voice: {
      caller: 'Maya',
      number: '(555) 044-3321',
      lines: [
        { speaker: 'caller', text: 'My tooth is really aching — can I get seen today?' },
        {
          speaker: 'ai',
          text: 'That sounds urgent, Maya. Dr. Lee has a 4:30 emergency slot today. Hold it?',
        },
        { speaker: 'caller', text: 'Yes please. Do you take Delta Dental?' },
        {
          speaker: 'ai',
          text: 'We’re in-network with Delta Dental PPO. Adding it to your file now.',
        },
        { speaker: 'caller', text: 'Perfect. Thank you.' },
        {
          speaker: 'ai',
          text: 'Confirmed for 4:30 today. If it worsens, call anytime — we’re here 24/7.',
        },
      ],
    },
    bookingConfirm: 'Confirmed — today at 4:30 p.m. with Dr. Lee. Reminder text sent.',
    intents: {
      greeting: 'Hi! You’ve reached Brightside Dental — I can find you the earliest slot.',
      price: 'Cleanings start at $120; we’re in-network with most plans. Want me to check yours?',
      hours: 'We see patients Mon–Fri, 8 a.m.–6 p.m. — and I can book emergencies any hour.',
      services: 'We handle emergency same-day visits, cleanings, and whitening.',
      thanks: 'Feel better soon — I’m here if you need me.',
      fallback: 'Tell me what’s going on and I’ll get you the earliest opening.',
    },
  },
  gyms: {
    brand: {
      primary: '#e07b39',
      soft: 'rgba(224,123,57,0.14)',
      onPrimary: '#fff7f0',
      gradient: ['#1a110d', '#8f4a1e'],
      icon: Dumbbell,
    },
    site: {
      tagline: 'Trials and memberships, booked on autopilot.',
      services: ['7-day trial', 'Foundations class', '1:1 coaching'],
      cta: 'Start a free trial',
    },
    scenario: { customer: 'Noah', request: 'a 7-day trial', slot: 'Foundations · Mon 6 p.m.' },
    bookingLabel: 'trial',
    dashboard: {
      bookings: 173,
      revenue: 15397,
      leads: 287,
      missedCalls: 7,
      messages: 2210,
      avgTicket: 89,
      week: [22, 25, 24, 28, 29, 20, 25],
    },
    voice: {
      caller: 'Ava',
      number: '(555) 055-9812',
      lines: [
        { speaker: 'caller', text: 'Do you have a free week pass?' },
        {
          speaker: 'ai',
          text: 'We do, Ava — a 7-day trial with all classes. I can start yours right now.',
        },
        { speaker: 'caller', text: 'What fits beginners?' },
        {
          speaker: 'ai',
          text: 'Foundations on Mon/Wed at 6 p.m. is perfect. Add you to Monday’s class?',
        },
        { speaker: 'caller', text: 'Yes! How much is membership?' },
        {
          speaker: 'ai',
          text: '$89/mo, no contract. You’re booked for Monday 6 p.m. See you there!',
        },
      ],
    },
    bookingConfirm: 'You’re in — 7-day trial started, Foundations on Monday 6 p.m. See you then.',
    intents: {
      greeting: 'Hi! You’ve reached Forge Athletics — I can start a trial or book a class.',
      price: 'Membership is $89/mo with no contract. Founders rate this week. Want in?',
      hours: 'The gym is open 5 a.m.–11 p.m. daily — but I book classes any hour.',
      services: '7-day trials, Foundations classes, and 1:1 coaching.',
      thanks: 'Anytime — see you in the gym!',
      fallback: 'Tell me your goal and I’ll pick the right class for you.',
    },
  },
  hotels: {
    brand: {
      primary: '#3f6cb5',
      soft: 'rgba(63,108,181,0.14)',
      onPrimary: '#f2f6fc',
      gradient: ['#0e1624', '#2a4a7d'],
      icon: BedDouble,
    },
    site: {
      tagline: 'Every inquiry becomes a booking.',
      services: ['King harbor view', 'Pet-friendly rooms', 'Early check-in'],
      cta: 'Check availability',
    },
    scenario: { customer: 'Sam', request: 'a king harbor-view room', slot: 'Friday–Sunday' },
    bookingLabel: 'stay',
    dashboard: {
      bookings: 84,
      revenue: 26880,
      leads: 132,
      missedCalls: 4,
      messages: 1055,
      avgTicket: 320,
      week: [9, 12, 13, 15, 17, 8, 10],
    },
    voice: {
      caller: 'Ella',
      number: '(555) 067-5540',
      lines: [
        { speaker: 'caller', text: 'Do you have a room for this weekend?' },
        {
          speaker: 'ai',
          text: 'We have a king room with a harbor view open Friday–Sunday, Ella. Hold it?',
        },
        { speaker: 'caller', text: 'Is it pet friendly? My lab is 60 pounds.' },
        {
          speaker: 'ai',
          text: 'Yes — dogs up to 80 pounds welcome. There’s a dog park two blocks away.',
        },
        { speaker: 'caller', text: 'Perfect, hold it.' },
        {
          speaker: 'ai',
          text: 'Holding the king harbor view for Friday–Sunday. Check-in at 3 p.m. — confirmed!',
        },
      ],
    },
    bookingConfirm: 'Held — king harbor view, Friday–Sunday. Check-in at 3 p.m. Confirmation sent.',
    intents: {
      greeting: 'Hi! You’ve reached The Harbor Inn — I can check availability anytime.',
      price: 'King harbor-view rooms run $320/night. I can check your dates.',
      hours: 'Check-in is 3 p.m., check-out 11 a.m. — and I take reservations all night.',
      services: 'Harbor-view kings, pet-friendly rooms, and free early check-in.',
      thanks: 'We’ll see you soon — I’m here if you need anything.',
      fallback: 'Tell me your dates and I’ll check what’s open.',
    },
  },
  lawyers: {
    brand: {
      primary: '#5b4fa8',
      soft: 'rgba(91,79,168,0.16)',
      onPrimary: '#f5f3fc',
      gradient: ['#121020', '#3d3580'],
      icon: Landmark,
    },
    site: {
      tagline: 'Every lead qualified in seconds.',
      services: ['Free 20-min consult', 'Personal injury', 'Family law'],
      cta: 'Book a free consult',
    },
    scenario: { customer: 'Tom', request: 'a free consult', slot: 'Tomorrow 11 a.m.' },
    bookingLabel: 'consult',
    dashboard: {
      bookings: 41,
      revenue: 61500,
      leads: 173,
      missedCalls: 5,
      messages: 820,
      avgTicket: 1500,
      week: [4, 5, 6, 8, 9, 5, 4],
    },
    voice: {
      caller: 'Ben',
      number: '(555) 078-1129',
      lines: [
        { speaker: 'caller', text: 'I was in a car accident last week. Can I talk to someone?' },
        {
          speaker: 'ai',
          text: 'I’m sorry to hear that, Ben. Our team can help — I can book a free 20-min consult today.',
        },
        { speaker: 'caller', text: 'Do I need to come in?' },
        { speaker: 'ai', text: 'Not at all — video, phone, or in person. Whatever’s easiest.' },
        { speaker: 'caller', text: 'Video works. Tomorrow at 11?' },
        { speaker: 'ai', text: 'Locked in — calendar invite with the link sent. Speak soon.' },
      ],
    },
    bookingConfirm: 'Consult booked — tomorrow 11 a.m. by video. Calendar invite sent.',
    intents: {
      greeting: 'Hi — Hart & Cole Law intake here. I can schedule a free consult in seconds.',
      price: 'Consultations are free — we only get paid if we win your case.',
      hours: 'We’re in the office Mon–Fri, 9–5 — but I take intakes any hour.',
      services: 'Personal injury, family law, and free 20-minute consults.',
      thanks: 'Take care — I’m here if you need anything.',
      fallback:
        'Tell me a little about your situation and I’ll connect you with the right attorney.',
    },
  },
  'real-estate': {
    brand: {
      primary: '#1f7a8c',
      soft: 'rgba(31,122,140,0.15)',
      onPrimary: '#f0f9fa',
      gradient: ['#0d1a1e', '#155a68'],
      icon: Home,
    },
    site: {
      tagline: 'Listings matched and showings booked.',
      services: ['3+ bed homes', 'First-time buyers', 'Staging consults'],
      cta: 'Book a showing',
    },
    scenario: { customer: 'Ana', request: 'a 3-bed under $400k', slot: 'Saturday 10 a.m.' },
    bookingLabel: 'showing',
    dashboard: {
      bookings: 58,
      revenue: 26100,
      leads: 173,
      missedCalls: 5,
      messages: 1890,
      avgTicket: 450,
      week: [7, 9, 10, 11, 12, 6, 3],
    },
    voice: {
      caller: 'Chris',
      number: '(555) 089-4410',
      lines: [
        { speaker: 'caller', text: 'I’m looking for a 3-bed under $400k in Maplewood.' },
        {
          speaker: 'ai',
          text: 'Great, Chris — I have 3 homes matching that. Want me to send them over?',
        },
        { speaker: 'caller', text: 'Yes! Any with a big yard?' },
        {
          speaker: 'ai',
          text: '14 Birch Lane has a fenced half-acre. Want a walkthrough this weekend?',
        },
        { speaker: 'caller', text: 'Saturday at 10 works.' },
        {
          speaker: 'ai',
          text: 'Saturday 10 a.m. confirmed at 14 Birch Ln. Address sent — see you there!',
        },
      ],
    },
    bookingConfirm:
      'Showing booked — Saturday 10 a.m. at 14 Birch Ln. Address and directions sent.',
    intents: {
      greeting: 'Hi! Cedar & Stone here — I can match listings or book showings anytime.',
      price: 'I’ve got 3-beds from $320k. What’s your budget and I’ll pull matches?',
      hours: 'Showings run 9–7 daily — but I can prep matches any hour.',
      services: 'Home listings, first-time buyer help, and staging consults.',
      thanks: 'Happy house hunting — I’m here if you need anything.',
      fallback: 'Tell me what you’re looking for and I’ll pull matching listings.',
    },
  },
  coaches: {
    brand: {
      primary: '#a9771f',
      soft: 'rgba(169,119,31,0.16)',
      onPrimary: '#fffaf0',
      gradient: ['#19130b', '#6b4d14'],
      icon: Target,
    },
    site: {
      tagline: 'Discovery calls, booked on autopilot.',
      services: ['Free discovery call', 'Growth sprint', '1:1 coaching'],
      cta: 'Book a discovery call',
    },
    scenario: { customer: 'Kim', request: 'a discovery call', slot: 'Wednesday 2 p.m.' },
    bookingLabel: 'call',
    dashboard: {
      bookings: 36,
      revenue: 5400,
      leads: 120,
      missedCalls: 3,
      messages: 640,
      avgTicket: 150,
      week: [4, 5, 6, 7, 8, 3, 3],
    },
    voice: {
      caller: 'Jordan',
      number: '(555) 090-7782',
      lines: [
        { speaker: 'caller', text: 'Hi, I want to grow my business. How do I start?' },
        {
          speaker: 'ai',
          text: 'Amazing, Jordan — I’ll set up a free discovery call with Sara this week. What day works?',
        },
        { speaker: 'caller', text: 'Wednesday afternoon?' },
        {
          speaker: 'ai',
          text: 'Wednesday 2 p.m. it is. What stage is your business at so Sara can prep?',
        },
        { speaker: 'caller', text: 'Early stage, service business.' },
        {
          speaker: 'ai',
          text: 'Perfect — she’ll bring a tailored plan. Confirmed for Wednesday 2 p.m.',
        },
      ],
    },
    bookingConfirm: 'Discovery call confirmed — Wednesday 2 p.m. Sara will bring a tailored plan.',
    intents: {
      greeting: 'Hi! Northstar Coaching here — I can book your free discovery call.',
      price: 'The discovery call is free. Coaching sprints start at $1,200/mo.',
      hours: 'Sara coaches Mon–Thu — but I book calls any hour.',
      services: 'Free discovery calls, growth sprints, and 1:1 coaching.',
      thanks: 'Excited for you — I’m here if you need anything.',
      fallback: 'Tell me what you want to grow and I’ll find the right next step.',
    },
  },
  'car-dealers': {
    brand: {
      primary: '#4a7ba6',
      soft: 'rgba(74,123,166,0.15)',
      onPrimary: '#f2f7fb',
      gradient: ['#0e1419', '#2b5a80'],
      icon: Car,
    },
    site: {
      tagline: 'Showroom open 24/7.',
      services: ['Certified used SUVs', 'Test drives', 'Trade-in quotes'],
      cta: 'Book a test drive',
    },
    scenario: { customer: 'Omar', request: 'a test drive', slot: 'Saturday 11 a.m.' },
    bookingLabel: 'test drive',
    dashboard: {
      bookings: 52,
      revenue: 13000,
      leads: 141,
      missedCalls: 4,
      messages: 1560,
      avgTicket: 250,
      week: [6, 8, 9, 10, 11, 4, 4],
    },
    voice: {
      caller: 'Nina',
      number: '(555) 101-3392',
      lines: [
        { speaker: 'caller', text: 'Any certified used SUVs under $30k?' },
        {
          speaker: 'ai',
          text: 'Yes, Nina — 4 certified SUVs under $30k. Want me to text the list?',
        },
        { speaker: 'caller', text: 'Does the RAV4 have CarPlay?' },
        { speaker: 'ai', text: 'The 2022 RAV4 XLE does, 38k miles. Want a test drive this week?' },
        { speaker: 'caller', text: 'Let’s do Saturday.' },
        {
          speaker: 'ai',
          text: 'Saturday 11 a.m. booked for the RAV4. I’ll confirm by text the day before.',
        },
      ],
    },
    bookingConfirm:
      'Test drive booked — Saturday 11 a.m., 2022 RAV4 XLE. Text confirmation coming.',
    intents: {
      greeting: 'Hi! Lakeview Motors here — I can pull inventory or book a test drive.',
      price: 'Certified SUVs start at $24k. What budget are you working with?',
      hours: 'The showroom is open 9–7 — but I can line up test drives any hour.',
      services: 'Certified used SUVs, test drives, and trade-in quotes.',
      thanks: 'Happy driving — I’m here if you need anything.',
      fallback: 'Tell me what you’re looking for and I’ll check what’s on the lot.',
    },
  },
  construction: {
    brand: {
      primary: '#b0762f',
      soft: 'rgba(176,118,47,0.16)',
      onPrimary: '#fff9f0',
      gradient: ['#17120b', '#6d451a'],
      icon: HardHat,
    },
    site: {
      tagline: 'Estimates without the phone tag.',
      services: ['Free on-site estimate', 'Bath remodels', 'Decks'],
      cta: 'Get a free estimate',
    },
    scenario: { customer: 'Pete', request: 'a bathroom quote', slot: 'Thursday 10 a.m.' },
    bookingLabel: 'estimate',
    dashboard: {
      bookings: 29,
      revenue: 10150,
      leads: 88,
      missedCalls: 6,
      messages: 520,
      avgTicket: 350,
      week: [3, 4, 5, 5, 6, 3, 3],
    },
    voice: {
      caller: 'Gwen',
      number: '(555) 112-8907',
      lines: [
        { speaker: 'caller', text: 'Can you quote a bathroom remodel?' },
        {
          speaker: 'ai',
          text: 'Sure, Gwen — full baths typically run $18k–$28k. I can book a free on-site estimate this week.',
        },
        { speaker: 'caller', text: 'How fast can you start?' },
        { speaker: 'ai', text: 'We’re about 3 weeks out. I can hold a mid-month start.' },
        { speaker: 'caller', text: 'Great, book the estimate.' },
        {
          speaker: 'ai',
          text: 'Estimate booked for Thursday 10 a.m. Prep details sent. See you then!',
        },
      ],
    },
    bookingConfirm: 'Estimate booked — Thursday 10 a.m. Prep checklist sent.',
    intents: {
      greeting:
        'Hi! Summit Builders office here — I can book estimates or answer project questions.',
      price: 'Bath remodels run $18k–$28k. A free on-site estimate gets you an exact number.',
      hours: 'We work Mon–Fri, 7–5 — but I book estimates any hour.',
      services: 'Bath remodels, decks, and free on-site estimates.',
      thanks: 'Anytime — I’m here if you need anything.',
      fallback: 'Tell me about your project and I’ll book the right next step.',
    },
  },
  retail: {
    brand: {
      primary: '#b25d8a',
      soft: 'rgba(178,93,138,0.15)',
      onPrimary: '#fff5fa',
      gradient: ['#1b1218', '#7a3c5c'],
      icon: ShoppingBag,
    },
    site: {
      tagline: 'Customers answered at midnight.',
      services: ['Curated linen', 'Free shipping over $75', 'Gift wrapping'],
      cta: 'Shop the collection',
    },
    scenario: { customer: 'Lily', request: 'a linen dress, size 6', slot: 'held for 24 hours' },
    bookingLabel: 'order',
    dashboard: {
      bookings: 97,
      revenue: 9215,
      leads: 206,
      missedCalls: 2,
      messages: 1730,
      avgTicket: 95,
      week: [12, 14, 16, 15, 17, 10, 13],
    },
    voice: {
      caller: 'Mia',
      number: '(555) 123-4409',
      lines: [
        { speaker: 'caller', text: 'Do you have the linen dress in a size 6?' },
        {
          speaker: 'ai',
          text: 'We do, Mia — I’ve put the last size 6 on hold for you for 24 hours.',
        },
        { speaker: 'caller', text: 'Can you ship to Boston?' },
        {
          speaker: 'ai',
          text: 'Absolutely, free over $75. Want the checkout link with shipping included?',
        },
        { speaker: 'caller', text: 'Yes, please!' },
        {
          speaker: 'ai',
          text: 'Sent to your phone. The hold keeps it for 24h — thanks, Willow & Pine!',
        },
      ],
    },
    bookingConfirm: 'Checkout link sent — the size 6 linen dress is on hold for 24 hours.',
    intents: {
      greeting: 'Hi! Willow & Pine here — I can check sizes, holds, or shipping.',
      price: 'The linen collection runs $85–$140, and shipping is free over $75.',
      hours: 'The shop is open 10–6, but I can hold items for you any hour.',
      services: 'Curated linen, free shipping over $75, and gift wrapping.',
      thanks: 'Anytime — I’m here if you need anything.',
      fallback: 'Tell me what you’re after and I’ll check what’s in stock.',
    },
  },
};

export function getIndustryConfig(slug: IndustrySlug): IndustryConfig {
  return INDUSTRY_CONFIG[slug];
}
