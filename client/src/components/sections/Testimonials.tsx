import { motion } from 'framer-motion';
import { testimonials } from '../../data/content';
import { Card } from '../ui/Card';
import { Section } from '../ui/Section';

export function Testimonials() {
  return (
    <Section eyebrow="Client voices" title="Trusted by people making important moves" description="Real stories from households, investors and business owners who needed calm, capable guidance.">
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
            <Card className="h-full">
              <p className="text-lg italic text-slate-100">“{item.quote}”</p>
              <div className="mt-6">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-sm text-slate-400">{item.role}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
