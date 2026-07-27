import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';

const items = ['Contractors', 'Sole traders', 'Company directors', 'Trust lending', 'Financial documentation', 'Alternative lending options'];

export default function SelfEmployedBorrowersPage() {
  return (
    <>
      <PageMeta title="Self-Employed Borrowers" description="Support for self-employed borrowers who need more flexible and realistic lending guidance." />
      <Breadcrumbs />
      <Section eyebrow="Self-Employed Borrowers" title="A clearer path for variable income and business ownership" description="We help self-employed applicants present their finances in a way that lenders can understand and support.">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card>
            <div className="grid gap-3 sm:grid-cols-2">
              {items.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/40 p-3 text-sm text-slate-200">{item}</div>
              ))}
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-brand-500/15 to-slate-900">
            <h3 className="text-2xl font-semibold text-white">A practical approach to documentation</h3>
            <p className="mt-4 text-slate-300">We know how to frame business and personal income in a way that helps you access fair, realistic options.</p>
          </Card>
        </div>
      </Section>
    </>
  );
}
