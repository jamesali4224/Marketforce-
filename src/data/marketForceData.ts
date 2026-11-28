export type IndustryKey = 'all' | 'retail' | 'restaurant' | 'banking';

export type ChannelKey = 'onsite' | 'phone' | 'contact-center' | 'web';

export interface EvaluationChannel {
  id: ChannelKey;
  label: string;
  headline: string;
  description: string;
  sampleChecks: string[];
  turnaround: string;
}

export interface BrandStandardItem {
  id: string;
  title: string;
  pillar: string;
  industries: Exclude<IndustryKey, 'all'>[];
  detail: string;
}

export interface ProgressionStage {
  id: string;
  step: string;
  title: string;
  color: string;
  summary: string;
  drivers: string[];
  metricLabel: string;
}

export interface SolutionItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverable: string;
}

export const PDF_BRIEF_PATH =
  '/assets/aistudio/Market-Force-DS-Mystery-Shopping-US1601_0_2d2c5d09.pdf';

export const HERO_KPI_STRIP = [
  {
    value: '400,000+',
    label: 'Vetted Shoppers',
    context: 'North America & Europe contractor network',
  },
  {
    value: '100,000+',
    label: 'Monthly Assignments',
    context: 'Anonymous on-site, phone & digital audits',
  },
  {
    value: '100%',
    label: 'Audited Results',
    context: 'Every assignment verified for data integrity',
  },
  {
    value: '5 Industries',
    label: 'Domain Depth',
    context: 'Retail, Restaurant, Grocery, Banking & Hospitality',
  },
];

export const EVALUATION_CHANNELS: EvaluationChannel[] = [
  {
    id: 'onsite',
    label: 'On-Site Visits',
    headline: 'Physical location execution & front-line compliance',
    description:
      'Qualified evaluators anonymously visit brick-and-mortar locations to audit cleanliness, merchandising, employee engagement, wait times, and upselling behaviors.',
    sampleChecks: [
      'Interior, exterior & restroom cleanliness',
      'Greeting speed & sales force effectiveness',
      'Product selection, stock & brand compliance',
    ],
    turnaround: '24–48 hr audited report',
  },
  {
    id: 'phone',
    label: 'Phone Ordering',
    headline: 'Order accuracy, tone & cross-sell consistency',
    description:
      'Structured call evaluations measure hold times, menu/product knowledge, suggestive selling, and accurate order capture across every franchise and corporate store.',
    sampleChecks: [
      'Ring-to-answer speed & hold etiquette',
      'Menu/promotion articulation & upsell prompt',
      'Order confirmation & pickup readiness quote',
    ],
    turnaround: 'Same-day scoring & audio logs',
  },
  {
    id: 'contact-center',
    label: 'Contact Center',
    headline: 'Support resolution & brand voice alignment',
    description:
      'Independent evaluators test complex service inquiries, billing questions, and escalation paths to verify adherence to customer-care SLAs and compliance scripts.',
    sampleChecks: [
      'First-contact resolution accuracy',
      'Empathy, product fluency & compliance disclosure',
      'Invitation to return & satisfaction follow-up',
    ],
    turnaround: 'Real-time dashboard sync',
  },
  {
    id: 'web',
    label: 'Web Experience',
    headline: 'Digital checkout, BOPIS & omnichannel handoff',
    description:
      'End-to-end digital journeys evaluate site usability, promotion parity, cart friction, and buy-online-pickup-in-store execution from click to counter.',
    sampleChecks: [
      'Navigation clarity & promotion consistency',
      'Checkout friction & confirmation timing',
      'In-store pickup handoff & packaging quality',
    ],
    turnaround: 'Cross-channel benchmark index',
  },
];

export const INDUSTRY_FILTERS: { id: IndustryKey; label: string }[] = [
  { id: 'all', label: 'All 13 Standards' },
  { id: 'retail', label: 'Retail & Grocery' },
  { id: 'restaurant', label: 'Restaurant & Hospitality' },
  { id: 'banking', label: 'Banking & Financial' },
];

export const BRAND_STANDARDS: BrandStandardItem[] = [
  {
    id: 'branding-compliance',
    title: 'On-site branding and operational compliance',
    pillar: '01. Operational Compliance',
    industries: ['retail', 'restaurant', 'banking'],
    detail: 'Verify signage, seasonal promotional displays, and corporate SOP execution across corporate and franchise locations.',
  },
  {
    id: 'team-engagement',
    title: 'Team member appearance, friendliness and engagement',
    pillar: '02. Front-Line Execution',
    industries: ['retail', 'restaurant', 'banking'],
    detail: 'Assess uniform standards, eye contact, warm greetings, and proactive attentiveness during peak and off-peak shifts.',
  },
  {
    id: 'sales-effectiveness',
    title: 'Sales force effectiveness',
    pillar: '03. Revenue & Conversion',
    industries: ['retail', 'banking'],
    detail: 'Measure needs discovery, product recommendation accuracy, objection handling, and closing confidence.',
  },
  {
    id: 'training-impact',
    title: 'Impact of team training',
    pillar: '02. Front-Line Execution',
    industries: ['retail', 'restaurant', 'banking'],
    detail: 'Track whether classroom and LMS training modules translate into consistent customer-facing behaviors on the floor.',
  },
  {
    id: 'wait-service-time',
    title: 'Wait and service time',
    pillar: '01. Operational Compliance',
    industries: ['retail', 'restaurant', 'banking'],
    detail: 'Time-stamped measurements from queue entry and greeting to transaction completion or order delivery.',
  },
  {
    id: 'product-quality',
    title: 'Overall quality of product or service',
    pillar: '04. Guest Experience',
    industries: ['retail', 'restaurant', 'banking'],
    detail: 'Evaluate presentation, temperature, accuracy, and perceived value against your brand promise benchmark.',
  },
  {
    id: 'location-cleanliness',
    title: 'Cleanliness and general appearance of location — interior and exterior',
    pillar: '01. Operational Compliance',
    industries: ['retail', 'restaurant', 'banking'],
    detail: 'Inspect parking lots, entryways, lobbies, dining areas, teller stations, and point-of-sale counters.',
  },
  {
    id: 'product-availability',
    title: 'Product/service selection and availability',
    pillar: '03. Revenue & Conversion',
    industries: ['retail', 'restaurant'],
    detail: 'Identify out-of-stock SKUs, missing promotional items, and assortment gaps impacting basket size.',
  },
  {
    id: 'restroom-condition',
    title: 'Cleanliness, functionality and stock condition of restrooms',
    pillar: '01. Operational Compliance',
    industries: ['retail', 'restaurant'],
    detail: 'Verify soap, paper stock, fixture maintenance, and sanitation logs—a leading driver of repeat guest trust.',
  },
  {
    id: 'upselling',
    title: 'Upselling of additional products and services',
    pillar: '03. Revenue & Conversion',
    industries: ['retail', 'restaurant', 'banking'],
    detail: 'Measure consistent suggestive selling, add-on offers, loyalty enrollment, and cross-product referrals.',
  },
  {
    id: 'thank-you',
    title: 'Customer thank you and invitation to return',
    pillar: '04. Guest Experience',
    industries: ['retail', 'restaurant', 'banking'],
    detail: 'Confirm warm transaction closing, receipt handoff, and genuine invitation for a future visit.',
  },
  {
    id: 'overall-experience',
    title: 'Overall on-site customer experience',
    pillar: '04. Guest Experience',
    industries: ['retail', 'restaurant', 'banking'],
    detail: 'Composite score synthesizing friction points, speed, environment, and staff attentiveness into one store KPI.',
  },
  {
    id: 'emotive-perceptions',
    title: 'Emotive and experiential perceptions of the customer',
    pillar: '04. Guest Experience',
    industries: ['retail', 'restaurant', 'banking'],
    detail: 'Capture qualitative sentiment—whether the customer felt valued, confident, and eager to recommend your brand.',
  },
];

export const PROGRESSION_STAGES: ProgressionStage[] = [
  {
    id: 'traffic',
    step: '01',
    title: 'Traffic',
    color: '#668E39',
    summary: 'Consistent exterior standards and local reputation attract first-time and repeat visits.',
    drivers: [
      'Ensure every corporate and franchise location upholds visible brand standards',
      'Audit exterior signage, curb appeal, and promotional readiness before peak campaigns',
    ],
    metricLabel: 'Location Readiness Baseline',
  },
  {
    id: 'operational-excellence',
    step: '02',
    title: 'Operational Excellence',
    color: '#00768E',
    summary: 'Unbiased, 100% audited field data pinpoints exactly where front-line coaching is needed.',
    drivers: [
      'Use mystery shopping feedback to coach managers and teams on specific behaviors',
      'Compare corporate vs. franchise adherence across all four service channels',
    ],
    metricLabel: '100% Audited Field Scoring',
  },
  {
    id: 'return-and-refer',
    step: '03',
    title: 'Return & Refer',
    color: '#E86A17',
    summary: 'Delighted guests return more frequently and actively refer peers to your locations.',
    drivers: [
      'Eliminate wait-time bottlenecks and stockouts that erode customer trust',
      'Reinforce greeting, thank-you, and invitation-to-return habits across shifts',
    ],
    metricLabel: 'Guest Loyalty & Retention Lift',
  },
  {
    id: 'financial-results',
    step: '04',
    title: 'Financial Results',
    color: '#33373A',
    summary: 'Connect operational compliance directly to revenue growth via predictive modeling.',
    drivers: [
      'Predict financial outcomes from same-store comparable sales to net acquisitions',
      'Combine mystery shopping data with financial metrics and third-party vendor feeds',
    ],
    metricLabel: 'Same-Store Sales & Adoption',
  },
];

export const PROOF_OUTCOMES = [
  {
    metric: '+18.4%',
    timeframe: 'Same-Store Upsell Conversion in 90 Days',
    context: 'Multi-unit QSR & Casual Dining network (320+ locations)',
    description:
      'Targeted front-line coaching on suggestive selling and wait-time pacing lifted average check size across underperforming franchise regions.',
  },
  {
    metric: '94.2%',
    timeframe: 'Brand Compliance Within 2 Quarters',
    context: 'National Specialty Retail & Grocery footprint (450+ stores)',
    description:
      'Bi-weekly on-site audits and restroom/merchandising checks closed compliance variance between top-decile and bottom-quartile locations.',
  },
  {
    metric: '3.1x',
    timeframe: 'Faster Manager Coaching Cycle Time',
    context: 'Regional Retail Banking branch network (180+ branches)',
    description:
      'Same-week audited scorecards paired mystery shop observations with branch product-adoption targets for immediate teller and advisor coaching.',
  },
];

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    id: 'advisory',
    number: '01',
    title: 'Strategic Advisory Services',
    summary:
      'Questionnaire architecture, compliance weighting, and executive program design tailored to your industry benchmarks.',
    deliverable: 'Custom Brand Standards Blueprint',
  },
  {
    id: 'technology',
    number: '02',
    title: 'Technology',
    summary:
      'Real-time online reporting portals, location-level scorecards, and automated exception alerts for regional directors.',
    deliverable: 'Online Reporting & Alert Platform',
  },
  {
    id: 'channels',
    number: '03',
    title: 'Measurement Channels',
    summary:
      'Coordinated evaluation across on-site visits, phone ordering, contact centers, and digital/web storefronts.',
    deliverable: 'Omnichannel Shopper Deployment',
  },
  {
    id: 'analytics',
    number: '04',
    title: 'Analytics & Insights',
    summary:
      'Predictive analytics and financial modeling combining mystery shopping visits with financial metrics and third-party vendor data.',
    deliverable: 'Same-Store Financial Correlation Model',
  },
  {
    id: 'research',
    number: '05',
    title: 'Market Research',
    summary:
      'Competitive benchmarking and emotive customer perception studies to understand why guests choose and refer your brand.',
    deliverable: 'Competitive & Emotive Benchmark Study',
  },
];
