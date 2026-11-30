/**
 * Duolism Homepage Content Data File
 * Edit any section text, promises, FAQs, systems, and contact details directly here.
 */

export const CONTACT_INFO = {
  email: 'duolism02@gmail.com',
  phone: '9080914927',
  phoneFormatted: '+91 90809 14927',
  whatsappUrl: 'https://wa.me/919080914927',
  hours: 'Mon – Fri · 09:00 — 18:00 EST'
};

export const HERO_DATA = {
  label: 'THINKING MACHINES',
  titlePart1: 'Thinking',
  titlePart2: 'Machines',
  subtitle: 'Autonomous AI agents, digital marketing & production workflow automation.',
  buttons: [
    { text: 'See what we build', href: '/provide', primary: true },
    { text: 'Book a free audit', href: '/contact', primary: false }
  ],
  footerLine: 'Built for real estate, healthcare, professional services and e-commerce.',
  hotspots: [
    {
      id: 'automate',
      label: 'Automate',
      headline: 'Autonomous AI Automation',
      description: 'AI that handles the repetitive work: replying to leads, booking appointments, answering calls, chasing invoices and reporting.',
      linkText: 'See all systems',
      linkHref: '/provide'
    },
    {
      id: 'market',
      label: 'Market',
      headline: 'Precision Inbound Growth',
      description: 'Social media, content and lead generation that bring the right people into your automations.',
      linkText: 'Talk to us',
      linkHref: '/contact'
    },
    {
      id: 'process',
      label: 'Process',
      headline: 'Five-Step Autopilot Engineering',
      description: 'Audit, map, build, pilot, improve.',
      steps: [
        '01 Free audit',
        '02 Map and prioritize',
        '03 Build and connect',
        '04 Pilot and test',
        '05 Launch and improve'
      ],
      linkText: 'Book an audit',
      linkHref: '/contact'
    }
  ]
};

export const MARQUEE_ITEMS = [
  'AI AGENTS',
  'WORKFLOW AUTOMATION',
  'LEAD RESPONSE',
  'VOICE RECEPTIONIST',
  'SOCIAL MEDIA',
  'CONTENT',
  'REPORTING',
  'INTEGRATIONS'
];

export const KEYWORDS_PHYSICS = [
  'AUTOMATION',
  'AGENTS',
  'LEADS',
  'WORKFLOWS',
  'FOLLOW-UP',
  'BOOKINGS',
  'CONTENT',
  'SOCIAL',
  'REPORTING',
  'INTEGRATIONS',
  'VOICE',
  'CHATBOTS'
];

export const PROBLEM_DATA = {
  label: 'THE PROBLEM',
  headline: 'Your best people are doing copy-and-paste.',
  cards: [
    {
      title: 'Slow replies',
      description: 'A lead that waits hours is a lead that goes elsewhere.'
    },
    {
      title: 'Forgotten follow-ups',
      description: 'Good prospects slip through when follow-up depends on memory.'
    },
    {
      title: 'Tab-hopping',
      description: 'Data gets retyped between your CRM, inbox, calendar and spreadsheets.'
    },
    {
      title: 'Reports that take days',
      description: 'Numbers are compiled by hand, so decisions come late.'
    }
  ]
};

export const WHAT_WE_DO_DATA = {
  label: 'WHAT WE DO',
  headline: 'Two disciplines. One system.',
  disciplines: [
    {
      name: 'AI Automation',
      items: [
        'Workflow automation',
        'AI agents and chatbots',
        'Voice receptionists',
        'CRM and tool integrations',
        'Document processing'
      ]
    },
    {
      name: 'Digital Marketing',
      items: [
        'Social media management',
        'Content creation',
        'Short-form video',
        'Lead-generation funnels',
        'Email and WhatsApp campaigns'
      ]
    }
  ],
  link: {
    text: 'Explore all 20 systems',
    href: '/provide'
  }
};

export const HOW_IT_WORKS_DATA = {
  label: 'HOW IT WORKS',
  headline: 'From busywork to autopilot in five steps.',
  steps: [
    {
      number: '01',
      title: 'Free audit',
      description: 'We learn how your business runs and where time and leads leak.'
    },
    {
      number: '02',
      title: 'Map and prioritize',
      description: 'We chart the workflow and pick the first automation with the fastest payoff.'
    },
    {
      number: '03',
      title: 'Build and connect',
      description: 'We build it inside the tools you already use.'
    },
    {
      number: '04',
      title: 'Pilot and test',
      description: 'A small, measurable pilot. You approve tone and rules before it goes live.'
    },
    {
      number: '05',
      title: 'Launch and improve',
      description: 'We monitor, report monthly and keep improving.'
    }
  ]
};

export const SYSTEMS_SLIDER_DATA = {
  label: 'SYSTEMS IN ACTION',
  badge: 'Illustrative flows',
  button: {
    text: 'View all systems',
    href: '/provide'
  },
  slides: [
    {
      number: '01/06',
      title: 'Instant lead responder',
      flow: ['New lead', 'AI writes reply', 'Sent in under a minute', 'CRM updated']
    },
    {
      number: '02/06',
      title: 'AI voice receptionist',
      flow: ['Call comes in', 'AI answers', 'Books or takes a message', 'Team notified']
    },
    {
      number: '03/06',
      title: 'Appointment booking agent',
      flow: ['Request', 'Checks calendar', 'Confirms', 'Sends reminders']
    },
    {
      number: '04/06',
      title: 'Support chatbot',
      flow: ['Question', 'Searches your FAQ', 'Answers', 'Hands off to a human if needed']
    },
    {
      number: '05/06',
      title: 'Review manager',
      flow: ['Happy customer', 'Review request', 'Reply drafted', 'Bad reviews flagged']
    },
    {
      number: '06/06',
      title: 'Weekly reporting',
      flow: ['Data pulled', 'KPIs compiled', 'Report emailed on schedule']
    }
  ]
};

export const WHO_WE_HELP_DATA = {
  label: 'WHO WE HELP',
  headline: 'Built for businesses that run on enquiries.',
  tiles: [
    {
      sector: 'Real estate',
      tagline: 'Lead capture & showings',
      detail: 'Answer every lead instantly, qualify buyers, book viewings.'
    },
    {
      sector: 'Healthcare and wellness',
      tagline: 'Patient intake & retention',
      detail: 'Fewer no-shows, smoother intake, reminders on autopilot.'
    },
    {
      sector: 'Professional services',
      tagline: 'Firms, agencies & practices',
      detail: 'Faster intake, proposals and invoicing, less admin.'
    },
    {
      sector: 'E-commerce',
      tagline: 'Direct-to-consumer scale',
      detail: 'Support, abandoned carts and post-purchase flows that run themselves.'
    }
  ]
};

export const PACKAGES_DATA = {
  label: 'PACKAGES',
  headline: 'Predictable scale. Modular deployment.',
  footnote: 'Pricing is shared after your free audit.',
  button: {
    text: 'Get a custom quote',
    href: '/contact'
  },
  tiers: [
    {
      name: 'Starter',
      scope: 'Lead capture and response',
      features: [
        'Instant responder',
        'Lead qualifier',
        'Booking agent',
        'Follow-ups'
      ]
    },
    {
      name: 'Growth',
      scope: 'Customer experience',
      featured: true,
      features: [
        'Everything in Starter',
        'Support chatbot',
        'Review manager',
        'Reminders'
      ]
    },
    {
      name: 'Scale',
      scope: 'Whole-business automation',
      features: [
        'Everything in Growth',
        'Operations automations',
        'Reporting dashboards',
        'Monthly improvement plan'
      ]
    }
  ]
};

export const PROMISES_DATA = {
  label: 'HOW WE WORK',
  headline: 'Five promises.',
  promises: [
    {
      title: 'Outcomes over tech',
      description: 'We talk about leads, hours and revenue, not tools.'
    },
    {
      title: 'Humans stay in control',
      description: 'Risky steps get a human check, and you approve tone and rules.'
    },
    {
      title: 'Your data stays yours',
      description: 'We work in your accounts with limited access and an NDA.'
    },
    {
      title: 'Documented and handed over',
      description: 'Video walkthroughs and simple docs for every system.'
    },
    {
      title: 'Measured every month',
      description: 'Hours saved, leads captured, bookings made.'
    }
  ]
};

export const FAQ_DATA = {
  label: 'FAQ',
  headline: 'Answers before we begin.',
  faqs: [
    {
      q: 'How long until the first automation is live?',
      a: 'A small first automation usually goes live within one to two weeks, depending on the tools involved.'
    },
    {
      q: 'Do we have to change our tools?',
      a: 'No. We connect to what you already use, such as your CRM, email, calendar and WhatsApp.'
    },
    {
      q: 'Will the AI sound robotic?',
      a: 'You review and approve the tone and wording before launch, and any conversation can be handed to a person.'
    },
    {
      q: 'Is our data safe?',
      a: 'We work in your own accounts with limited access, sign an NDA and follow privacy rules such as GDPR where they apply.'
    },
    {
      q: 'What does it cost?',
      a: 'It depends on scope. We start with a short paid pilot and share a clear quote after the free audit.'
    },
    {
      q: 'What if something breaks?',
      a: 'We build in error alerts, and monthly plans include monitoring and fixes.'
    }
  ]
};

export const TEAM_DATA = {
  label: 'TEAM',
  headline: 'Three people. One calm operation.',
  // Hidden by default until filled with real profiles per instructions
  filled: false,
  members: [
    { name: '[NAME]', role: 'Builder', desc: 'automations and agents.' },
    { name: '[NAME]', role: 'Brand and content', desc: 'social and strategy.' },
    { name: '[NAME]', role: 'Sales and client success', desc: 'your point of contact.' }
  ]
};

export const FINAL_CTA_DATA = {
  label: 'READY WHEN YOU ARE',
  headline: "Let's automate the boring parts.",
  button: {
    text: 'Book a free automation audit',
    href: '/contact'
  },
  email: 'duolism02@gmail.com'
};
