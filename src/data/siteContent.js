export const company = {
  name: 'Abel Software',
  shortName: 'Abel',
  legacy: '17+',
  email: 'technical.abelsoft@gmail.com',
  phones: ['+91 95004 34172', '+91 88831 32186'],
  addressLines: [
    '6/152-C, M.S. Road',
    'Near Syndicate Bank, Parvathipuram',
    'Nagercoil - 629001, Tamil Nadu',
  ],
  mapEmbed:
    'https://www.google.com/maps?q=Parvathipuram%2C%20Nagercoil&z=14&output=embed',
  vision:
    'To be a global leader in innovative software solutions that empower financial institutions and businesses to grow with confidence, clarity, and operational excellence.',
  mission:
    'To deliver cutting-edge, reliable, and scalable software solutions that simplify operations, improve decision-making, and create long-term value for every client we serve.',
  about:
    'Abel Software is a long-standing software company based in Nagercoil, focused on business automation products for finance, billing, and branch-driven operations. For more than 17 years, the team has helped organizations streamline daily workflows, strengthen reporting, improve customer service, and operate with greater control across deposits, lending, accounting, taxation, and collections.',
}

export const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Clients', path: '/clients' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact', path: '/contact' },
]

export const products = [
  {
    slug: 'nidhi-management-software',
    name: 'Nidhi Management Software',
    eyebrow: 'Core Product',
    summary:
      'A complete solution for deposit operations, jewel loans, branch accounting, and member-centric workflows.',
    hero:
      'Built for growing Nidhi organizations that need a dependable platform for shares, deposits, loans, and reporting.',
    highlights: [
      'End-to-end share and member administration',
      'Deposit lifecycle tracking across FD and RD products',
      'Jewel loan operations with security and audit visibility',
      'Multi-branch controls with centralized reporting',
    ],
    modules: [
      {
        title: 'Share Management',
        description:
          'Manage member onboarding, share allocation, share certificates, transfers, and shareholder records with clear audit history.',
      },
      {
        title: 'Jewel Loan Management',
        description:
          'Handle jewel appraisal records, pledge details, interest calculation, renewals, loan settlement, and overdue follow-up.',
      },
      {
        title: 'Fixed Deposit',
        description:
          'Create and manage fixed deposits with maturity handling, nominee details, interest schedules, renewals, and payout control.',
      },
      {
        title: 'Recurring Deposit',
        description:
          'Track installments, due collections, late fee rules, maturity values, and customer statements for recurring deposit schemes.',
      },
      {
        title: 'Accounts Management',
        description:
          'Maintain ledgers, vouchers, receipts, payment entries, day books, cash books, and branch-wise financial visibility.',
      },
      {
        title: 'Additional Features',
        description:
          'Includes multi-branch access, role-based security, operational reports, customer statements, backup discipline, and MIS dashboards.',
      },
    ],
  },
  {
    slug: 'jewel-finance-software',
    name: 'Jewel Finance Software',
    eyebrow: 'Finance Suite',
    summary:
      'Finance-focused software for loan management, repayment tracking, accounting, and repetitive process automation.',
    hero:
      'Designed for finance teams that need speed, consistency, and better visibility across each loan lifecycle.',
    highlights: [
      'Loan onboarding and due-date control',
      'Fast loan closure and settlement workflows',
      'Integrated finance and accounting records',
      'Automation for reminders, ledgers, and reports',
    ],
    modules: [
      {
        title: 'Loan Management',
        description:
          'Create loan accounts, define repayment structures, manage collateral details, and monitor outstanding balances in real time.',
      },
      {
        title: 'Loan Closure',
        description:
          'Support part-payment, foreclosure, interest settlement, redemption workflows, and final closure reporting with accuracy.',
      },
      {
        title: 'Accounting',
        description:
          'Keep vouchers, cash and bank transactions, ledger books, balance summaries, and branch-level accounts synchronized.',
      },
      {
        title: 'Automation Features',
        description:
          'Reduce manual work through automated calculations, recurring statements, status alerts, and scheduled reporting outputs.',
      },
    ],
  },
  {
    slug: 'gst-billing-software',
    name: 'GST Billing Software',
    eyebrow: 'Tax & Billing',
    summary:
      'A billing platform for GST invoices, tax calculations, inventory records, returns support, and business reporting.',
    hero:
      'Made for teams that need simple, compliant invoicing and sharper control over GST-ready operations.',
    highlights: [
      'Quick GST invoice creation',
      'Automatic tax logic and rate handling',
      'GSTR-1 and 3B workflow support',
      'Inventory and report visibility in one place',
    ],
    modules: [
      {
        title: 'GST Invoices',
        description:
          'Generate professional sales invoices, purchase records, itemized bills, and customer-ready tax documents with ease.',
      },
      {
        title: 'Tax Calculation',
        description:
          'Automate CGST, SGST, IGST, discounts, and totals to reduce errors and speed up everyday billing operations.',
      },
      {
        title: 'Returns',
        description:
          'Prepare records needed for GSTR-1 and GSTR-3B filing workflows with structured transaction summaries and reconciliation support.',
      },
      {
        title: 'Inventory',
        description:
          'Track stock movement, item masters, reorder-sensitive products, and valuation visibility alongside invoice activity.',
      },
      {
        title: 'Reports',
        description:
          'Access sales reports, tax summaries, item movement statements, party ledgers, and decision-ready billing analytics.',
      },
    ],
  },
  {
    slug: 'chit-management-software',
    name: 'Chit Management Software',
    eyebrow: 'Collections Platform',
    summary:
      'A complete chit operations system for schemes, members, bidding, collection, payouts, loans, and reporting.',
    hero:
      'Purpose-built for chit businesses that need disciplined collections, member confidence, and transparent records.',
    highlights: [
      'Scheme configuration and auction support',
      'Member lifecycle tracking',
      'Collections and payout workflow management',
      'Operational and financial reporting',
    ],
    modules: [
      {
        title: 'Scheme Creation',
        description:
          'Configure chit values, duration, installment schedules, groups, commission rules, and scheme-level business controls.',
      },
      {
        title: 'Member Management',
        description:
          'Maintain subscriber profiles, nominee details, KYC references, communication history, and account relationships.',
      },
      {
        title: 'Bidding',
        description:
          'Run bid cycles with transparent discount logic, prized member records, auction outcomes, and historical traceability.',
      },
      {
        title: 'Collection',
        description:
          'Track installment collections, arrears, due management, receipts, and branch-wise daily collection performance.',
      },
      {
        title: 'Payout',
        description:
          'Control prized payouts with approvals, deductions, documentation, and customer-ready payout records.',
      },
      {
        title: 'Loan',
        description:
          'Support loan processing tied to members and chit-related financial workflows with dependable monitoring and follow-up.',
      },
      {
        title: 'Reports',
        description:
          'Generate scheme summaries, subscriber statements, auction reports, collection registers, dues, and management MIS reports.',
      },
    ],
  },
]

export const trustStats = [
  { value: '17+', label: 'years of delivery' },
  { value: '4', label: 'specialized product lines' },
  { value: '6+', label: 'featured clients in this profile' },
  { value: '24/7', label: 'commitment to dependable support' },
]

export const whyChooseUs = [
  {
    title: 'Deep Domain Understanding',
    description:
      'Our products are shaped around the realities of finance, deposits, billing, collections, and branch-led operations.',
  },
  {
    title: 'Built for Reliability',
    description:
      'From daily transactions to long-term reporting, every workflow is designed for stability, clarity, and consistent execution.',
  },
  {
    title: 'Scalable Operations',
    description:
      'Abel Software supports organizations as they expand teams, branches, schemes, and transaction volumes.',
  },
  {
    title: 'Long-Term Partnership',
    description:
      'Clients stay with us because we combine product capability with practical support and a service mindset.',
  },
]

export const clients = [
  'Krishnan Vaka Nidhi Limited',
  'ASS Nidhi Limited',
  'Fatima Annai Nidhi Limited',
  'Jegatheeswaran Nidhi Limited',
  'Pon Vasantham Nidhi Limited',
  'New Subam Finance',
]

export const testimonials = [
  {
    name: 'Gopu',
    role: 'System Administrator',
    quote:
      'Abel Software helped us bring day-to-day operations into a single disciplined workflow. The system is dependable, simple to use, and saves valuable time for our team.',
  },
  {
    name: 'Chellakkon Tharmaraj',
    role: 'Director',
    quote:
      'What stands out is the combination of practical product design and responsive support. It gives us confidence as we grow our organization.',
  },
  {
    name: 'Jegatheeswaran',
    role: 'Client Partner',
    quote:
      'The reporting and process visibility have made management decisions easier. We can monitor operations with much more clarity than before.',
  },
  {
    name: 'New Subam Finance',
    role: 'Finance Company',
    quote:
      'Automation, accounting control, and smooth day-to-day handling have made a real difference. Abel Software feels like a long-term technology partner.',
  },
]

export const seoByPath = {
  '/': {
    title: 'Abel Software | 17+ Years of Trusted Software Excellence',
    description:
      'Premium software solutions for Nidhi, finance, GST billing, and chit operations with 17+ years of trusted delivery.',
  },
  '/about': {
    title: 'About Abel Software',
    description:
      'Learn about Abel Software, its mission, vision, and 17+ year legacy in dependable business software solutions.',
  },
  '/products': {
    title: 'Products | Abel Software',
    description:
      'Explore Nidhi Management Software, Jewel Finance Software, GST Billing Software, and Chit Management Software.',
  },
  '/clients': {
    title: 'Clients | Abel Software',
    description:
      'See the organizations that trust Abel Software for dependable automation and operational control.',
  },
  '/testimonials': {
    title: 'Testimonials | Abel Software',
    description:
      'Read client testimonials that reflect Abel Software’s product quality, service, and credibility.',
  },
  '/contact': {
    title: 'Contact Abel Software',
    description:
      'Connect with Abel Software in Nagercoil for product demos, consultations, and support.',
  },
}

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug)
}
