import { motion } from 'framer-motion';
import { BadgeCheck, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-2 text-sm text-brand-100">
            <BadgeCheck size={16} /> Trusted mortgage & finance advice in Aotearoa
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Clear finance guidance for life’s next move.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Credible helps first home buyers, families, investors and business owners navigate lending with confidence, transparency and genuine care.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact">Book a consultation</Button>
            <Button href="/home-loans" variant="secondary">Explore services</Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={16} /> Independent expert support</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck size={16} /> Tailored lending options</span>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/15 to-white/5 p-8 shadow-soft backdrop-blur-xl">
          <div className="grid gap-4">
            {[
              ['95%', 'client satisfaction'],
              ['40+', 'lender relationships'],
              ['24/7', 'guidance & support']
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-3xl font-semibold text-white">{value}</p>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-brand-400/20 bg-brand-500/10 p-4 text-sm text-slate-200">
            <div className="flex items-center justify-between">
              <span>Next appointment availability</span>
              <span className="font-semibold text-white">This week</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
