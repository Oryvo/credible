import type { ArticleItem, FaqItem, NavItem, ServiceItem, TeamMember, TestimonialItem } from '../types';

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Home Loans', href: '/home-loans' },
  { label: 'Insurance', href: '/insurance' },
  { label: 'Business Finance', href: '/business-finance' },
  { label: 'First Home Buyers', href: '/first-home-buyers' },
  { label: 'Property Investors', href: '/property-investors' },
  { label: 'Self-Employed Borrowers', href: '/self-employed-borrowers' },
  { label: 'Refinancing', href: '/refinancing' },
  { label: 'About', href: '/about' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/contact' }
];

export const services: ServiceItem[] = [
  { title: 'Home Loans', description: 'Guidance for buying, building and refinancing with clarity.', href: '/home-loans', icon: 'home' },
  { title: 'Insurance', description: 'Protect your income, family and mortgage with tailored cover.', href: '/insurance', icon: 'shield' },
  { title: 'Business Finance', description: 'Flexible lending for growth, cashflow and expansion.', href: '/business-finance', icon: 'building' }
];

export const testimonials: TestimonialItem[] = [
  { name: 'Marlon & Sarah', role: 'First home buyers', quote: 'Credible made the whole experience calm, clear and genuinely supportive.' },
  { name: 'Daniel R.', role: 'Property investor', quote: 'The team helped us refinance and restructure our property portfolio with confidence.' },
  { name: 'Nina B.', role: 'Small business owner', quote: 'Professional, prompt and thoughtful from day one.' }
];

export const articles: ArticleItem[] = [
  { title: 'How to prepare for your first home loan conversation', category: 'First Home Buyers', excerpt: 'A practical guide to gathering documents and understanding what lenders want to see.', href: '/resources' },
  { title: 'When refinancing may be worth reviewing', category: 'Refinancing', excerpt: 'Explore the reasons families and investors revisit their lending structure.', href: '/resources' },
  { title: 'What business owners should know before applying for finance', category: 'Business Finance', excerpt: 'A simple checklist to make your next funding conversation smoother.', href: '/resources' }
];

export const teamMembers: TeamMember[] = [
  { name: 'Ava Carter', role: 'Director & Mortgage Adviser', bio: 'Ava leads strategy with a focus on clear advice and strong client outcomes.' },
  { name: 'Liam O’Connor', role: 'Senior Finance Broker', bio: 'Liam specialises in investment lending and complex property structuring.' },
  { name: 'Mia Chen', role: 'Insurance & Protection Adviser', bio: 'Mia helps clients protect what matters most with straightforward planning.' }
];

export const faqs: FaqItem[] = [
  { question: 'Do you work with first home buyers?', answer: 'Absolutely. We support first home buyers from pre-approval through to settlement and beyond.' },
  { question: 'Can you help self-employed applicants?', answer: 'Yes. We work with contractors, sole traders and company directors using flexible documentation options.' },
  { question: 'Is refinancing worth considering?', answer: 'Often yes, especially when rates, goals or cashflow have shifted since your original loan.' }
];
