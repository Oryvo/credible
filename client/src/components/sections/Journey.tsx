import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Card } from '../ui/Card';
import { Section } from '../ui/Section';

const stages = [
  'Understand your goals and timeline',
  'Compare suitable lending and protection options',
  'Prepare your documentation and strategy',
  'Guide you through approval and settlement'
];

export function Journey() {
  return (
    <Section eyebrow="How it works" title="A calm, structured process from start to finish" description="We simplify the moving parts so you can focus on the decision, not the admin.">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <Card>
          <div className="space-y-4">
            {stages.map((stage, index) => (
              <motion.div key={stage} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                <CheckCircle2 className="mt-1 text-brand-100" size={18} />
                <p className="text-slate-200">{stage}</p>
              </motion.div>
            ))}
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-white/10 to-brand-500/10">
          <p className="text-sm uppercase tracking-[0.25em] text-brand-100">Client journey</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">No guesswork. No pressure. Just clear momentum.</h3>
          <p className="mt-4 text-slate-300">We coordinate the pieces that matter most, from paperwork to lender conversations, so you are always moving forward with confidence.</p>
        </Card>
      </div>
    </Section>
  );
}
