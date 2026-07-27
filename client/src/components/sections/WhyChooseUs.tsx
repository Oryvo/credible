import { motion } from 'framer-motion';
import { ArrowRight, Compass, Handshake, ShieldCheck } from 'lucide-react';
import { Card } from '../ui/Card';
import { Section } from '../ui/Section';

const points = [
  { title: 'Transparent advice', description: 'We explain the options plainly and help you compare trade-offs with clarity.' },
  { title: 'Strong lender access', description: 'We work with a broad panel to fit your situation rather than forcing a one-size-fits-all approach.' },
  { title: 'Personalised support', description: 'Expect calm, responsive guidance that keeps your goals front and centre.' }
];

export function WhyChooseUs() {
  return (
    <Section eyebrow="Why Credible" title="A brokerage built around trust, strategy and momentum" description="We bring experience, care and structure to high-stakes financial decisions.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-brand-500/20 to-slate-900 p-8">
          <div className="mb-4 inline-flex rounded-full bg-white/10 p-3 text-brand-100"><Compass size={20} /></div>
          <h3 className="text-2xl font-semibold text-white">Real guidance when the decision matters.</h3>
          <p className="mt-4 text-slate-300">Whether you are buying, refinancing or scaling a business, we turn complexity into a clear next step.</p>
          <a href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-100">
            Meet the team <ArrowRight size={16} />
          </a>
        </motion.div>
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-1">
          {points.map((point, index) => (
            <motion.div key={point.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}>
              <Card className="h-full">
                <div className="mb-4 inline-flex rounded-full bg-brand-500/10 p-3 text-brand-100">{index === 0 ? <ShieldCheck size={18} /> : index === 1 ? <Handshake size={18} /> : <Compass size={18} />}</div>
                <h4 className="text-lg font-semibold text-white">{point.title}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-300">{point.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
