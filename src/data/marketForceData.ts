export type VenueKey =
  | 'retail'
  | 'banks'
  | 'gas-stations'
  | 'post-office';

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  highlight: string;
}

export interface InspectionCriterion {
  id: string;
  number: string;
  title: string;
  detail: string;
}

export interface VenueOption {
  id: VenueKey;
  label: string;
  sampleFocus: string;
  typicalDuration: string;
}

export interface EvaluatorBenefit {
  id: string;
  number: string;
  title: string;
  description: string;
  badgeLabel: string;
}

export const HERO_KPI_STRIP = [
  {
    value: '400,000+',
    label: 'Network Members',
    context: 'Certified mystery shoppers across North America',
  },
  {
    value: '100,000+',
    label: 'Monthly Assignments',
    context: 'Consistent opportunities across leading brands',
  },
  {
    value: '4 Core Venues',
    label: 'Key Evaluation Sectors',
    context: 'Retail stores, banks, gas stations & post offices',
  },
  {
    value: '100% Flexible',
    label: 'Your Schedule',
    context: 'Full control over dates, deadlines & workload',
  },
];

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Recruit & Certify',
    summary:
      "First, we recruit Marketforce mystery shoppers from our network of 400,000 members across North America. These mystery shoppers are certified and trained to observe and report on various aspects of the client's business, such as customer service, product quality, and employee behavior.",
    highlight: 'Certified & trained evaluators',
  },
  {
    step: '02',
    title: 'Visit Undercover',
    summary:
      "Once the assignment is assigned to the mystery shopper, they visit the client's establishment undercover, posing as a regular customer. During their visit, they carefully observe and take note of their experience, paying attention to every detail.",
    highlight: 'Authentic customer perspective',
  },
  {
    step: '03',
    title: 'Submit Detailed Report',
    summary:
      'Afterward, the mystery shopper submits a detailed report, providing feedback and insights about their visit. This report is then reviewed, analyzed, and compiled into a comprehensive evaluation that is shared with the client.',
    highlight: 'Reviewed & analyzed insights',
  },
  {
    step: '04',
    title: 'Enhance Customer Experience',
    summary:
      'Finally, the client can use this valuable information to identify areas of improvement and enhance their overall customer experience. Mystery shopping is a fascinating process that helps businesses gain valuable insights into their operations and provides them with a unique opportunity to enhance their services.',
    highlight: 'Measurable service improvements',
  },
];

export const INSPECTION_CRITERIA: InspectionCriterion[] = [
  {
    id: 'greeting-time',
    number: '01',
    title: 'How long it takes before the secret shopper is greeted',
    detail:
      'Record exact arrival and greeting timestamps to evaluate front-line attentiveness and queue responsiveness.',
  },
  {
    id: 'treatment',
    number: '02',
    title: 'How the secret shopper was treated during their visit at the location',
    detail:
      'Assess employee courtesy, warmth, product knowledge, and helpfulness throughout the interaction.',
  },
  {
    id: 'cleanliness',
    number: '03',
    title: 'Cleanliness of location and employees',
    detail:
      'Observe interior and exterior facility upkeep, dining or counter areas, restrooms, and staff presentation.',
  },
  {
    id: 'meal-quality',
    number: '04',
    title: 'Quality and taste of meal served',
    detail:
      'Evaluate food temperature, presentation, order accuracy, and overall taste against brand standards.',
  },
  {
    id: 'selection-prices',
    number: '05',
    title: 'Selection of products/food and prices',
    detail:
      'Verify stock availability, promotional displays, menu clarity, and accurate price signage.',
  },
  {
    id: 'speed-efficiency',
    number: '06',
    title: 'Speed and efficiency of service',
    detail:
      'Track checkout pace, order fulfillment time, and how smoothly staff handle busy service windows.',
  },
];

export const VENUE_OPTIONS: VenueOption[] = [
  {
    id: 'retail',
    label: 'Retail Stores',
    sampleFocus: 'Greeting speed, fitting rooms, stock availability & checkout efficiency',
    typicalDuration: '20–35 min visit',
  },
  {
    id: 'banks',
    label: 'Banks',
    sampleFocus: 'Teller courtesy, wait times, financial product discovery & branch appearance',
    typicalDuration: '15–25 min visit',
  },
  {
    id: 'gas-stations',
    label: 'Gas Stations',
    sampleFocus: 'Forecourt cleanliness, pump functionality, store stock & cashier greeting',
    typicalDuration: '15–20 min visit',
  },
  {
    id: 'post-office',
    label: 'Post Office',
    sampleFocus: 'Counter queue times, parcel service clarity, staff helpfulness & lobby upkeep',
    typicalDuration: '15–25 min visit',
  },
];

export const EVALUATOR_BENEFITS: EvaluatorBenefit[] = [
  {
    id: 'extra-income',
    number: '01',
    title: 'Extra Income',
    description:
      'Earn with our transparent evaluation system that helps you improve your work and ensures fair, democratic scheduling.',
    badgeLabel: 'Transparent scheduling',
  },
  {
    id: 'fun-work',
    number: '02',
    title: 'Fun Work',
    description:
      'Learning more about interesting products and brands is fun, and helping companies make a difference is truly rewarding.',
    badgeLabel: 'Product & brand discovery',
  },
  {
    id: 'feel-valued',
    number: '03',
    title: 'Feel Valued',
    description:
      'With competition increasing daily, you’ll be a valuable asset to companies looking to improve customer experience.',
    badgeLabel: 'Direct business impact',
  },
  {
    id: 'fair-pay',
    number: '04',
    title: 'Fair Pay',
    description:
      'Marketforce ensures reasonable compensation and maintains secure and accurate financial control systems.',
    badgeLabel: 'Secure financial controls',
  },
  {
    id: 'flexible-hours',
    number: '05',
    title: 'Flexible Hours',
    description:
      'Enjoy full control over dates, deadlines, payments and workload.',
    badgeLabel: 'Full schedule autonomy',
  },
  {
    id: 'professional-reputation',
    number: '06',
    title: 'Professional Reputation',
    description:
      'Marketforce has a solid industry reputation and is known for its credibility, stability, and variety of opportunities.',
    badgeLabel: 'Credibility & stability',
  },
];
