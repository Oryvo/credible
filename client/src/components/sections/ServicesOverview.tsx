import { motion } from 'framer-motion';
import { Building2, Home, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../../data/content';
import { Card } from '../ui/Card';
import { Section } from '../ui/Section';

const icons: Record<string, JSX.Element> = {
  home: <Home size={20} />,
  shield: <ShieldCheck size={20} />,
  building: <Building2 size={20} />
};

export function ServicesOverview() {
  return (
    <Section id="services" eyebrow="What we do" title="Specialist support across every stage of finance" description="From first home loans to complex commercial funding, our guidance is shaped around the decision you need to make next.">
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service, index) => (
          <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
            <Card className="h-full">
              <div className="mb-4 inline-flex rounded-full bg-brand-500/10 p-3 text-brand-100">{icons[service.icon]}</div>
              <h3 className="text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
              <Link to={service.href} className="mt-6 inline-flex items-center text-sm font-semibold text-brand-100">
                Discover more
              </Link>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
