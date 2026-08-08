import type { IndustrySlug } from '@/types';

/** One exchange in the hero demo conversation. */
export interface DemoTurn {
  /** Guest / customer message (what the AI answers). */
  question: string;
  /** The AI's reply shown in the chat. */
  answer: string;
}

export interface DemoScript {
  /** The persona the AI answers as. */
  persona: string;
  turns: DemoTurn[];
}

export interface IndustryPersona {
  slug: IndustrySlug;
  label: string;
  /** Browser tab / demo heading label. */
  demoName: string;
  script: DemoScript;
  /** Floating chip that pairs with this niche in the hero. */
  microcopy: string;
}

/** Ordered personas for the hero niche selector. */
export const PERSONAS: IndustryPersona[] = [
  {
    slug: 'salons',
    label: 'Salon & Spa',
    demoName: 'Lumière Studio',
    script: {
      persona: 'Bella at Lumière Studio',
      turns: [
        {
          question: 'Hi, do you have any openings for a balayage this week?',
          answer:
            "Hi! We have a Thursday 10am with Maya — she's our balayage lead. Want me to hold it for you?",
        },
        {
          question: 'Perfect, yes. Can I bring my dog?',
          answer: "Of course — we love pups. Booking Thursday 10am with Maya. What's your name?",
        },
        {
          question: "It's Jess. And what's the price?",
          answer:
            'Great, Jess. Balayage starts at $180. Your spot is confirmed — see you Thursday!',
        },
      ],
    },
    microcopy: 'The salon that books itself at 2am',
  },
  {
    slug: 'restaurants',
    label: 'Restaurant & Café',
    demoName: 'Osteria Rosa',
    script: {
      persona: 'Host at Osteria Rosa',
      turns: [
        {
          question: 'Hi, table for two tonight around 7?',
          answer: 'Tonight at 7 we have a window table free — I can lock that in for you now.',
        },
        {
          question: 'Great. Do you have vegan options?',
          answer:
            "Yes — our chef's vegan tasting menu is a favorite. Shall I note that for your table?",
        },
        {
          question: 'Please. It’s our anniversary.',
          answer: 'Happy anniversary! I’ve added a dessert on the house. Table for two, 7pm.',
        },
      ],
    },
    microcopy: 'No more missed reservations',
  },
  {
    slug: 'clinics',
    label: 'Med Spa & Clinic',
    demoName: 'Meridian Health',
    script: {
      persona: 'Front desk at Meridian Health',
      turns: [
        {
          question: 'I’d like to schedule a new-patient physical.',
          answer:
            'Absolutely — our first available is Tuesday at 9:30 with Dr. Cole. Shall I book it?',
        },
        {
          question: 'I don’t have insurance yet, is that ok?',
          answer:
            'No problem — new patients can pay self-pay. I can also email our cash-pay price list.',
        },
        {
          question: 'Great, book it and email me the list.',
          answer: 'Done! Confirmation sent. Please arrive 15 minutes early with your ID.',
        },
      ],
    },
    microcopy: 'Front desk that never sleeps',
  },
  {
    slug: 'dentists',
    label: 'Dental Practice',
    demoName: 'Brightside Dental',
    script: {
      persona: 'Reception at Brightside Dental',
      turns: [
        {
          question: 'My tooth is aching, can I get seen today?',
          answer:
            'That sounds urgent — Dr. Lee has a 4:30 emergency slot open today. Want me to reserve it?',
        },
        {
          question: 'Yes please. Do you take Delta Dental?',
          answer: 'We do — we’re in-network with Delta Dental PPO. I’ve added a reminder for you.',
        },
        {
          question: 'Perfect. See you at 4:30.',
          answer: 'See you soon. If the pain worsens, call us anytime — we’re here 24/7.',
        },
      ],
    },
    microcopy: 'Emergency slots filled, not lost',
  },
  {
    slug: 'gyms',
    label: 'Fitness Studio',
    demoName: 'Forge Athletics',
    script: {
      persona: 'Coach at Forge Athletics',
      turns: [
        {
          question: 'Do you have a free week pass?',
          answer: 'We do — 7-day trial with access to all classes. I can start yours right now.',
        },
        {
          question: 'What classes fit beginners?',
          answer:
            'Foundations on Mon/Wed at 6pm is perfect for new lifters. Shall I add you to tomorrow’s class?',
        },
        {
          question: 'Yes! Also how much is membership?',
          answer: '$89/mo, no contract. You’re booked — see you at 6pm tomorrow.',
        },
      ],
    },
    microcopy: 'Trials booked on autopilot',
  },
  {
    slug: 'hotels',
    label: 'Hotel & Inn',
    demoName: 'The Harbor Inn',
    script: {
      persona: 'Concierge at The Harbor Inn',
      turns: [
        {
          question: 'Do you have a room for this weekend?',
          answer: 'We have a king room with a harbor view open Friday–Sunday. Shall I hold it?',
        },
        {
          question: 'Is it pet friendly? My lab is 60lbs.',
          answer:
            'Yes — dogs up to 80lbs welcome. There’s a dog park two blocks away. Holding the king room!',
        },
        {
          question: 'Perfect, and what time is check-in?',
          answer: 'Check-in is 3pm, but early check-in at 1pm is free if you want it. Confirmed!',
        },
      ],
    },
    microcopy: 'Every inquiry becomes a booking',
  },
  {
    slug: 'lawyers',
    label: 'Law Firm',
    demoName: 'Hart & Cole Law',
    script: {
      persona: 'Intake at Hart & Cole Law',
      turns: [
        {
          question: 'I was in a car accident last week, can I talk to someone?',
          answer:
            "I'm sorry to hear that. Our personal-injury team can help — I can schedule a free 20-min consult today.",
        },
        {
          question: 'Do I need to come into the office?',
          answer:
            'Not at all — we meet by video, phone, or in person. Whatever is easiest for you.',
        },
        {
          question: 'Video works. Tomorrow at 11?',
          answer: 'Locked in — I’ve sent a calendar invite with the link. Speak soon.',
        },
      ],
    },
    microcopy: 'Leads answered in 3 seconds',
  },
  {
    slug: 'real-estate',
    label: 'Real Estate',
    demoName: 'Cedar & Stone Realty',
    script: {
      persona: 'Listing agent at Cedar & Stone',
      turns: [
        {
          question: 'I’m looking for a 3-bed under $400k in Maplewood.',
          answer: 'Great — I have 3 homes matching that right now. Want me to send them over?',
        },
        {
          question: 'Yes! Are any with a big backyard?',
          answer:
            '#14 Birch Lane has a fenced half-acre. I’ve sent all three — want a walkthrough this weekend?',
        },
        {
          question: 'Saturday at 10 works. Thanks!',
          answer:
            'Saturday 10am confirmed for 14 Birch Ln. I’ll text you the address + list of the other two.',
        },
      ],
    },
    microcopy: 'Every lead qualified in seconds',
  },
  {
    slug: 'coaches',
    label: 'Coaching & Consulting',
    demoName: 'Northstar Coaching',
    script: {
      persona: 'Assistant for Northstar Coaching',
      turns: [
        {
          question: 'Hi, I want to grow my business. How do I start?',
          answer:
            "Amazing — I'll set you up for a free discovery call with Sara this week. Which day suits you?",
        },
        {
          question: 'Wednesday afternoon?',
          answer:
            'Wednesday 2pm it is. Can you share what stage your business is at so Sara can prep?',
        },
        {
          question: 'Early stage, service business.',
          answer: 'Perfect — she’ll bring a tailored plan. Confirmed for Wednesday 2pm.',
        },
      ],
    },
    microcopy: 'Your AI sales assistant',
  },
  {
    slug: 'car-dealers',
    label: 'Car Dealership',
    demoName: 'Lakeview Motors',
    script: {
      persona: 'Sales team at Lakeview Motors',
      turns: [
        {
          question: 'Do you have any certified used SUVs under $30k?',
          answer: 'Yes — 4 certified SUVs under $30k in stock. Want me to text you the list?',
        },
        {
          question: 'Does that RAV4 have Apple CarPlay?',
          answer: 'The 2022 RAV4 XLE does, plus 38k miles. Want a test drive this week?',
        },
        {
          question: 'Let’s do Saturday.',
          answer:
            'Saturday 11am booked for the RAV4 test drive. I’ll confirm by text the day before.',
        },
      ],
    },
    microcopy: 'Showroom open 24/7',
  },
  {
    slug: 'construction',
    label: 'Contractor & Trades',
    demoName: 'Summit Builders',
    script: {
      persona: 'Office at Summit Builders',
      turns: [
        {
          question: 'Can you give me a quote for a bathroom remodel?',
          answer:
            'Sure — a full bath remodel typically runs $18k–$28k. I can book a free on-site estimate this week.',
        },
        {
          question: 'How fast can you start?',
          answer: 'We’re booking 3 weeks out right now. I can hold a mid-month start for you.',
        },
        {
          question: 'Great, book the estimate.',
          answer: 'Estimate booked for Thursday 10am. I’ve sent a confirmation with what to prep.',
        },
      ],
    },
    microcopy: 'Estimates without the phone tag',
  },
  {
    slug: 'retail',
    label: 'Boutique & Retail',
    demoName: 'Willow & Pine',
    script: {
      persona: 'Associate at Willow & Pine',
      turns: [
        {
          question: 'Do you have this linen dress in a size 6?',
          answer: 'We do — I’ve put the last size 6 on hold for you. It’s yours for 24 hours.',
        },
        {
          question: 'Can you ship it to Boston?',
          answer:
            'Absolutely, free over $75. Want me to send the checkout link with shipping included?',
        },
        {
          question: 'Yes, please!',
          answer: 'Sent to your phone — the link holds your dress for 24h. Thanks, Willow & Pine!',
        },
      ],
    },
    microcopy: 'Customers answered at midnight',
  },
];

export interface Metric {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
  sublabel: string;
}

export const METRICS: Metric[] = [
  {
    value: 3.2,
    decimals: 1,
    suffix: 'x',
    label: 'More booked appointments',
    sublabel: 'avg. after 90 days',
  },
  { value: 11, suffix: 'x', label: 'Faster response time', sublabel: 'from hours to seconds' },
  { value: 94, suffix: '%', label: 'Leads never missed', sublabel: 'answered 24/7' },
  { value: 320, label: 'Main Street businesses', sublabel: 'across 12 industries' },
];

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  setup: string;
  monthly: string;
  monthlyNote?: string;
  featured?: boolean;
  cta: string;
  features: string[];
}

export const PRICING: PricingTier[] = [
  {
    id: 'launch',
    name: 'Launch',
    tagline: 'For the business that just wants to stop missing calls.',
    setup: '$499',
    monthly: '$199',
    cta: 'Start with Launch',
    features: [
      'AI website with your branding',
      '24/7 AI receptionist on the site',
      'Booking + calendar sync',
      'Local SEO setup',
      'Monthly performance report',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'The full system that books customers while you sleep.',
    setup: '$999',
    monthly: '$399',
    monthlyNote: 'Most popular',
    featured: true,
    cta: 'Get the full system',
    features: [
      'Everything in Launch',
      'AI texts & calls your leads back',
      'Instagram / Google review engine',
      '2-way WhatsApp + SMS inbox',
      'Re-targeting + follow-up campaigns',
      'Priority human support',
    ],
  },
  {
    id: 'scaled',
    name: 'Scaled',
    tagline: 'For multi-location teams that need every channel covered.',
    setup: '$1,999',
    monthly: '$899',
    cta: 'Talk to an advisor',
    features: [
      'Everything in Growth',
      'Up to 5 locations',
      'Voice AI phone receptionist',
      'Unlimited team members & inboxes',
      'Custom automation workflows',
      'Dedicated account manager',
    ],
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  business: string;
  result: string;
  /** Industry + demo view to preview when the visitor clicks the card. */
  industry: IndustrySlug;
  view: 'website' | 'chat' | 'phone' | 'dashboard';
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Our phone used to ring all day and we’d answer half of it. Now the AI books 20+ appointments a week and I just show up to do the work.',
    name: 'Bella Marchetti',
    role: 'Owner',
    business: 'Lumière Studio',
    result: '22 appointments / week',
    industry: 'salons',
    view: 'dashboard',
  },
  {
    quote:
      'A competitor called us at 11pm and the AI handled them like a pro. We’ve had zero voicemails since — they don’t get a chance to leave one.',
    name: 'Marcus Webb',
    role: 'GM',
    business: 'Lakeview Motors',
    result: '0 missed leads in 60 days',
    industry: 'car-dealers',
    view: 'phone',
  },
  {
    quote:
      'The first month, the system booked 31 new-patient consults. That alone paid for the year. I don’t know how we ran the practice before.',
    name: 'Dr. Sarah Cole',
    role: 'Owner',
    business: 'Meridian Health',
    result: '$1,900 avg. new-patient value',
    industry: 'clinics',
    view: 'dashboard',
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: 'How fast can my business go live?',
    answer:
      'Most businesses are live within 7–10 days. We design your site, train your AI on your services, prices, and policies, then connect your calendar and phone. You review everything before we flip the switch.',
  },
  {
    question: 'What does the 30-day guarantee actually cover?',
    answer:
      'If your AI system hasn’t booked its first real paying customer within 30 days of going live, your first month is free. No fine print, no prorating games.',
  },
  {
    question: 'Do I need to sign a long contract?',
    answer:
      'No. There’s a one-time setup fee and a month-to-month plan. You can cancel anytime. We win by booking you customers, not by locking you in.',
  },
  {
    question: 'Will the AI sound robotic or mess up my bookings?',
    answer:
      'We script every AI in your voice — your staff listens to the first calls and approves the tone. Bookings sync directly to your calendar with confirmation texts, so double-bookings and no-shows drop to near zero.',
  },
  {
    question: 'What happens with my customer data?',
    answer:
      'It stays yours. We never sell data, we’re GDPR-compliant, and you can export everything any time. Your customers talk to your business, not a tech company.',
  },
  {
    question: 'Can I keep my current website and phone number?',
    answer:
      'Yes. If you already have a site you like, we upgrade your AI layer on top of it and keep your number. If you want a fresh site, that’s included in the setup.',
  },
];

export const GUARANTEE = {
  title: 'The 30-day booking guarantee',
  body: 'If your AI system hasn’t booked its first real paying customer within 30 days of going live, your first month is free.',
};
