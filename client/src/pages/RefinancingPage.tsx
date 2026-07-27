import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const reasons = ['Lower repayments', 'Better rates', 'Debt consolidation', 'Equity release', 'Mortgage review'];

export default function RefinancingPage() {
  return (
    <>
      <PageMeta title="Refinancing" description="Explore how refinancing could improve your rates, repayments and flexibility." />
      <Breadcrumbs />
      <Section eyebrow="Refinancing" title="Review your mortgage to unlock more value" description="A refinancing review can help you improve cashflow, reduce pressure or access equity for your next move.">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <div className="grid gap-3 sm:grid-cols-2">
              {reasons.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/40 p-3 text-sm text-slate-200">{item}</div>
              ))}
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-brand-500/15 to-slate-900">
            <h3 className="text-2xl font-semibold text-white">A smart review can create breathing room</h3>
            <p className="mt-4 text-slate-300">We compare your current structure against what may be available now, with a focus on both short-term relief and long-term strategy.</p>
            <div className="mt-6"><Button href="/contact">Review my options</Button></div>
          </Card>
        </div>
      </Section>
    </>
  );
}
