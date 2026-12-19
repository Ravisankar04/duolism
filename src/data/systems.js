/**
 * 20 Systems provided by Duolism
 * Categories: 'leads-sales' | 'customers' | 'operations' | 'marketing'
 * Edit titles, descriptions, and categories directly here.
 */
export const SYSTEMS_DATA = [
  // LEADS & SALES (7)
  {
    number: '01',
    category: 'leads-sales',
    categoryLabel: 'Leads & Sales',
    title: 'Instant lead responder',
    description: 'Replies to new leads from forms, ads or portals and saves them to your CRM.'
  },
  {
    number: '02',
    category: 'leads-sales',
    categoryLabel: 'Leads & Sales',
    title: 'AI lead qualifier',
    description: 'Asks about budget, timing and needs, then routes qualified leads to your team.'
  },
  {
    number: '03',
    category: 'leads-sales',
    categoryLabel: 'Leads & Sales',
    title: 'Appointment booking agent',
    description: 'Books, confirms, reschedules and syncs with the calendar.'
  },
  {
    number: '04',
    category: 'leads-sales',
    categoryLabel: 'Leads & Sales',
    title: 'AI voice receptionist and missed-call text-back',
    description: 'Answers calls 24/7, books or takes messages.'
  },
  {
    number: '05',
    category: 'leads-sales',
    categoryLabel: 'Leads & Sales',
    title: 'Follow-up and lead reactivation sequences',
    description: 'Follows up with new enquiries and reconnects with older leads.'
  },
  {
    number: '06',
    category: 'leads-sales',
    categoryLabel: 'Leads & Sales',
    title: 'Outbound prospecting engine',
    description: 'Finds, enriches and personalizes outreach, sends it and logs replies.'
  },
  {
    number: '07',
    category: 'leads-sales',
    categoryLabel: 'Leads & Sales',
    title: 'Proposal and quote generator',
    description: 'Call notes or a form become a branded proposal ready to e-sign.'
  },

  // CUSTOMERS (5)
  {
    number: '08',
    category: 'customers',
    categoryLabel: 'Customers',
    title: 'Support chatbot',
    description: 'For website, WhatsApp and Instagram, trained on the FAQ, with human handoff.'
  },
  {
    number: '09',
    category: 'customers',
    categoryLabel: 'Customers',
    title: 'Ticket triage and reply drafts',
    description: 'Sorts email and tickets by topic and urgency, drafts answers.'
  },
  {
    number: '10',
    category: 'customers',
    categoryLabel: 'Customers',
    title: 'Review and reputation manager',
    description: 'Requests Google reviews from happy customers, drafts replies, flags bad ones.'
  },
  {
    number: '11',
    category: 'customers',
    categoryLabel: 'Customers',
    title: 'Client onboarding automation',
    description: 'Welcome emails, forms, document collection, account setup.'
  },
  {
    number: '12',
    category: 'customers',
    categoryLabel: 'Customers',
    title: 'Reminders and no-show reduction',
    description: 'Sends SMS or WhatsApp reminders and lets people on the waitlist know when a slot opens.'
  },

  // OPERATIONS (6)
  {
    number: '13',
    category: 'operations',
    categoryLabel: 'Operations',
    title: 'Invoice and payment chaser',
    description: 'Creates invoices, sends polite reminders, reconciles payments.'
  },
  {
    number: '14',
    category: 'operations',
    categoryLabel: 'Operations',
    title: 'Document and data extraction',
    description: 'Pulls data from invoices, receipts, contracts and resumes into sheets or accounting tools.'
  },
  {
    number: '15',
    category: 'operations',
    categoryLabel: 'Operations',
    title: 'Meeting notes to CRM and tasks',
    description: 'Transcribes calls, summarizes, creates action items and follow-up emails.'
  },
  {
    number: '16',
    category: 'operations',
    categoryLabel: 'Operations',
    title: 'Internal knowledge assistant',
    description: 'Answers staff questions using your guides, Google Drive or Notion.'
  },
  {
    number: '17',
    category: 'operations',
    categoryLabel: 'Operations',
    title: 'Weekly reporting dashboards',
    description: 'KPIs from ads, sales and orders compiled and emailed automatically.'
  },
  {
    number: '18',
    category: 'operations',
    categoryLabel: 'Operations',
    title: 'Abandoned cart and post-purchase flows',
    description: 'Recovery, order updates, review requests, cross-sells (e-commerce).'
  },

  // MARKETING (2)
  {
    number: '19',
    category: 'marketing',
    categoryLabel: 'Marketing',
    title: 'Content repurposing engine',
    description: 'One video or article becomes posts, shorts and a newsletter, scheduled.'
  },
  {
    number: '20',
    category: 'marketing',
    categoryLabel: 'Marketing',
    title: 'Social DM and comment responder',
    description: 'Answers social messages and comments, saves contact details and tags leads.'
  }
];

if (typeof window !== 'undefined') {
  window.DUOLISM_SYSTEMS = SYSTEMS_DATA;
}
