import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const coverTypes = [
  'Life insurance',
  'Health insurance',
  'Trauma cover',
  'Income protection',
  'Mortgage protection',
  'Key person cover',
  'Claims support',
  'Annual reviews'
];

export default function InsurancePage() {
  return (
    <>
      <PageMeta title="Insurance" description="Protect your income, family and mortgage with tailored insurance advice from Credible." />
      <Breadcrumbs />
      <Section eyebrow="Insurance" title="Protection that supports your lifestyle and obligations" description="Our protection advice is designed to complement your lending strategy and keep your plan resilient over time.">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <div className="grid gap-3 sm:grid-cols-2">
              {coverTypes.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/40 p-3 text-sm text-slate-200">{item}</div>
              ))}
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-brand-500/15 to-slate-900">
            <h3 className="text-2xl font-semibold text-white">Make sure your plan still works when life changes</h3>
            <p className="mt-4 text-slate-300">We help clients review cover as income, family structures and mortgages evolve, so the protection remains practical and sustainable.</p>
            <div className="mt-6"><Button href="/contact">Arrange a review</Button></div>
          </Card>
        </div>
      </Section>
    </>
  );
}
