import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';

const items = [
  'Investment strategies',
  'Portfolio growth',
  'Structuring finance',
  'Equity',
  'Interest-only lending',
  'Portfolio reviews'
];

export default function PropertyInvestorsPage() {
  return (
    <>
      <PageMeta title="Property Investors" description="Support for property investors seeking smarter structures, growth strategies and flexible finance options." />
      <Breadcrumbs />
      <Section eyebrow="Property Investors" title="Investor finance with a long-term lens" description="We help investors build a thoughtful structure that balances growth, cashflow and risk.">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <div className="grid gap-3 sm:grid-cols-2">
              {items.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/40 p-3 text-sm text-slate-200">{item}</div>
              ))}
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-brand-500/15 to-slate-900">
            <h3 className="text-2xl font-semibold text-white">Flexible support for complex property plans</h3>
            <p className="mt-4 text-slate-300">Whether you are reviewing an existing portfolio or preparing for a new acquisition, we help you make decisions with confidence.</p>
          </Card>
        </div>
      </Section>
    </>
  );
}
