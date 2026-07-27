import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const services = ['Business loans', 'Working capital', 'Commercial property', 'Equipment finance', 'Development finance', 'Cashflow lending'];
const caseStudies = [
  { title: 'Cashflow lift for a growing trade business', summary: 'A faster decision-making process helped secure working capital at the right time.' },
  { title: 'Commercial property funding for expansion', summary: 'A structured proposal supported a strategic acquisition with stronger lender confidence.' }
];

export default function BusinessFinancePage() {
  return (
    <>
      <PageMeta title="Business Finance" description="Flexible business lending and commercial finance support from Credible for growing companies and ambitious operators." />
      <Breadcrumbs />
      <Section eyebrow="Business Finance" title="Finance that backs growth, scale and momentum" description="We help businesses access funding that supports working capital, expansion and long-term planning.">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/40 p-3 text-sm text-slate-200">{item}</div>
              ))}
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-brand-500/15 to-slate-900">
            <h3 className="text-2xl font-semibold text-white">Example case studies</h3>
            <div className="mt-4 space-y-4">
              {caseStudies.map((study) => (
                <div key={study.title} className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                  <h4 className="font-semibold text-white">{study.title}</h4>
                  <p className="mt-2 text-sm text-slate-300">{study.summary}</p>
                </div>
              ))}
            </div>
            <div className="mt-6"><Button href="/contact">Discuss your business needs</Button></div>
          </Card>
        </div>
      </Section>
    </>
  );
}
