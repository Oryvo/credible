import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../../data/content';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';

export function FaqPreview() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section eyebrow="Questions answered" title="Common things people ask before they begin" description="We make the first steps feel manageable, practical and pressure-free.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <h3 className="text-xl font-semibold text-white">Need a quick answer?</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">We can help you explore your options with a no-pressure conversation and a clear action plan.</p>
        </Card>
        <div className="space-y-3">
          {faqs.map((item, index) => (
            <motion.div key={item.question} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
              <button className="w-full rounded-2xl border border-white/10 bg-white/10 p-4 text-left" onClick={() => setOpen(open === index ? null : index)}>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-semibold text-white">{item.question}</span>
                  <ChevronDown className={`transition ${open === index ? 'rotate-180' : ''}`} size={18} />
                </div>
                {open === index && <p className="mt-3 text-sm leading-7 text-slate-300">{item.answer}</p>}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
