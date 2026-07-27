import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const offerings = [
  'First home buyers',
  'Pre-approvals',
  'Home purchase',
  'Refinancing',
  'Debt consolidation',
  'Investment lending',
  'Construction loans',
  'Bridging finance',
  'Low deposit lending',
  'Self-employed lending',
  'Non-bank lending',
  'Second-tier lending'
];

export default function HomeLoansPage() {
  return (
    <>
      <PageMeta title="Home Loans" description="Discover tailored mortgage solutions for homeowners, investors and ambitious borrowers across New Zealand." />
      <Breadcrumbs />
      <Section eyebrow="Home Loans" title="Lending support designed around your next move" description="We look at the full picture, from your goals to your repayment comfort, so your mortgage fits the life you want to build.">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <h3 className="text-2xl font-semibold text-white">Flexible borrowing solutions</h3>
            <p className="mt-4 text-slate-300">Whether you are buying your first home, refinancing an existing loan or structuring an investment purchase, we guide you through the options with clarity.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {offerings.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/40 p-3 text-sm text-slate-200">{item}</div>
              ))}
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-brand-500/15 to-slate-900">
            <p className="text-sm uppercase tracking-[0.25em] text-brand-100">Popular next steps</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Start with a strategy conversation</h3>
            <p className="mt-4 text-slate-300">We can help you understand your borrowing power, pre-approval options and the best timing for your move.</p>
            <div className="mt-6 flex gap-3">
              <Button href="/contact">Talk to an adviser</Button>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
