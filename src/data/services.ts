/** The eight services, in the locked order from the plan doc §3. */
export const services = [
  { id: 'limited-company-accounts-and-tax', name: 'Limited Company Accounts & Tax' },
  { id: 'self-assessment', name: 'Self Assessment' },
  { id: 'bookkeeping', name: 'Bookkeeping' },
  { id: 'vat-returns', name: 'VAT Returns' },
  { id: 'payroll-and-auto-enrolment', name: 'Payroll & Auto-Enrolment' },
  { id: 'statutory-audits', name: 'Statutory Audits' },
  { id: 'business-start-up-advisory', name: 'Business Start-Up Advisory' },
  { id: 'charity-and-non-profit-accounting', name: 'Charity & Non-Profit Accounting' },
] as const;

export type ServiceId = (typeof services)[number]['id'];
