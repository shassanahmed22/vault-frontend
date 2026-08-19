export type Transaction = {
  id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
};

export const transactions: Transaction[] = [
  { id: "t1", name: "Netflix", category: "Entertainment", amount: -15.49, date: "Aug 18" },
  { id: "t2", name: "Apple", category: "Subscriptions", amount: -2.99, date: "Aug 17" },
  { id: "t3", name: "Spotify", category: "Entertainment", amount: -10.99, date: "Aug 16" },
  { id: "t4", name: "Uber", category: "Transport", amount: -24.10, date: "Aug 15" },
  { id: "t5", name: "Amazon", category: "Shopping", amount: -68.32, date: "Aug 14" },
];

export const categoryBreakdown = [
  { label: "Housing", value: 42, color: "#10B981" },
  { label: "Food", value: 23, color: "#34D399" },
  { label: "Transport", value: 15, color: "#6EE7B7" },
  { label: "Subscriptions", value: 12, color: "#A7F3D0" },
  { label: "Other", value: 8, color: "#D1FAE5" },
];

export const spendingChart = [32, 48, 40, 62, 55, 70, 58, 74, 66, 82, 75, 90];

export const stats = [
  { label: "Managed on Vault", value: "$2.4B+" },
  { label: "Active users", value: "180K+" },
  { label: "Platform uptime", value: "99.99%" },
  { label: "Average rating", value: "4.9/5" },
];

export const testimonials = [
  {
    name: "Amara Chen",
    role: "Product Designer",
    avatar: "AC",
    quote:
      "Vault finally made my spending make sense. The insights feel like they were built by someone who actually looks at their own bank statement.",
  },
  {
    name: "Marcus Webb",
    role: "Freelance Developer",
    avatar: "MW",
    quote:
      "Switching between clients used to mean messy spreadsheets. Vault's dashboard gives me one clear view of everything moving through my accounts.",
  },
  {
    name: "Priya Raman",
    role: "Small Business Owner",
    avatar: "PR",
    quote:
      "The instant notifications alone are worth it. I know the moment money moves, which has saved me from more than one surprise charge.",
  },
];

export const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "For getting a clear picture of your everyday spending.",
    features: [
      "1 connected account",
      "Basic spending insights",
      "Monthly summary",
      "Email support",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "For people who want full control and real-time visibility.",
    features: [
      "Unlimited connected accounts",
      "Real-time analytics",
      "Instant notifications",
      "Custom budgets & goals",
      "Priority support",
    ],
    highlighted: true,
    cta: "Get Started",
  },
  {
    name: "Business",
    price: "$29",
    period: "/month",
    description: "For teams that need shared visibility and controls.",
    features: [
      "Everything in Pro",
      "Multi-user access",
      "Team spend controls",
      "Exportable reports",
      "Dedicated account manager",
    ],
    highlighted: false,
    cta: "Get Started",
  },
];

export const features = [
  {
    title: "Smart Money Management",
    description: "Track income, spending, and financial activity in one place.",
    icon: "Wallet",
  },
  {
    title: "Real-Time Insights",
    description: "Understand spending habits with clear, up-to-the-minute analytics.",
    icon: "LineChart",
  },
  {
    title: "Instant Notifications",
    description: "Stay informed the moment money moves, wherever it moves.",
    icon: "BellRing",
  },
  {
    title: "Bank-Level Security",
    description: "Modern security principles built in to protect your financial data.",
    icon: "ShieldCheck",
  },
];

export const securityPoints = [
  {
    title: "256-bit encryption",
    description: "Every piece of data is encrypted in transit and at rest.",
    icon: "Lock",
  },
  {
    title: "Secure authentication",
    description: "Modern, layered sign-in designed to keep accounts protected.",
    icon: "KeyRound",
  },
  {
    title: "Fraud monitoring",
    description: "Continuous monitoring built to flag unusual activity early.",
    icon: "Eye",
  },
  {
    title: "Privacy-first architecture",
    description: "Your data is yours — used to serve you, never sold.",
    icon: "ShieldCheck",
  },
];
