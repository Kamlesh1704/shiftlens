export interface Plan {
  readonly id: string;
  readonly name: string;
  readonly price: string;
  readonly features: readonly string[];
  readonly isFeatured: boolean;
}

export const PLANS: readonly Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '$9',
    features: ['1 project', 'Email support', 'Weekly reports'],
    isFeatured: false,
  },
  {
    id: 'team',
    name: 'Team',
    price: '$29',
    features: ['10 projects', 'Priority support', 'Daily reports', 'Shared dashboards'],
    isFeatured: true,
  },
  {
    id: 'scale',
    name: 'Scale',
    price: '$79',
    features: [
      'Unlimited projects',
      'Phone support',
      'Hourly reports',
      'Audit log',
      'Single sign-on',
    ],
    isFeatured: false,
  },
];
