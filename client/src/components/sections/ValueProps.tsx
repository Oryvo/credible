import { motion } from 'framer-motion';
import { ArrowRight, Landmark, Sparkles, TrendingUp } from 'lucide-react';
import { Card } from '../ui/Card';

export function ValueProps() {
  const items = [
    { title: 'Independent advice', description: 'We compare options across lenders without being tied to a single bank.', icon: <Landmark size={20} /> },
    { title: 'Human-first support', description: 'Clear communication and realistic guidance from first conversation to settlement.', icon: <Sparkles size={20} /> },
    { title: 'Strategy-led growth', description: 'Every recommendation is tailored to your goals, capacity and timeline.', icon: <TrendingUp size={20} /> }
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-8 md:px-8 lg:px-12">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item, index) => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
            <Card className="h-full">
              <div className="mb-4 inline-flex rounded-full bg-brand-500/10 p-3 text-brand-100">{item.icon}</div>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              <a href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-100">
                Learn more <ArrowRight size={16} />
              </a>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
