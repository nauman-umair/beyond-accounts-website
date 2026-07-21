/**
 * Single source of truth for company facts and site-wide settings.
 * Values come from HANDOVER.md §4 — use exactly as written there.
 */
export const site = {
  name: 'Beyond Accounts',
  legalName: 'Beyond Accounts Limited',
  tagline: 'We look beyond the numbers',
  description:
    'Independent Scottish firm of chartered certified accountants in Glasgow. Fixed fees, plain English, and specialist expertise for dentists, small businesses, and charities.',
  url: 'https://beyondaccounts.co.uk',

  phoneDisplay: '0141 611 1313',
  phoneHref: 'tel:+441416111313',
  email: 'info@beyondaccounts.co.uk',

  address: {
    unit: 'Unit GB, 1 Eagle Street',
    park: 'Craighall Business Park',
    city: 'Glasgow',
    postcode: 'G4 9XA',
  },

  companyNumber: 'SC743356',
  auditRegisterNumber: '3770890',
  legalLine:
    'Beyond Accounts Limited is a Private Limited Company registered in Scotland (SC743356). Authorised as a statutory auditor in the UK by the ACCA.',

  bookingUrl:
    'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ102A1k_nMf9YiPMwbVx39deBvAP5o02XTPKoQWLOPj-JpmSSw6TY3uw9APbXJH3iXz9DbGGC10',
  weavelyFormId: 'f93d99c7-082a-493b-a6e7-8df9b642003e',

  linkedin: 'https://www.linkedin.com/company/beyondaccounts',
  companiesHouseUrl:
    'https://find-and-update.company-information.service.gov.uk/company/SC743356',
  accaUrl: 'https://www.accaglobal.com',
  auditRegisterUrl: 'https://www.auditregister.org.uk',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Beyond+Accounts%2C+Unit+GB%2C+1+Eagle+Street%2C+Craighall+Business+Park%2C+Glasgow+G4+9XA',
} as const;

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Dentists', href: '/dentists' },
  { label: 'Small Businesses', href: '/small-businesses' },
  { label: 'Charities', href: '/charities' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const;
