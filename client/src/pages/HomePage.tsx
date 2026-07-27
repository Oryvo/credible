import { Hero } from '../components/sections/Hero';
import { ValueProps } from '../components/sections/ValueProps';
import { ServicesOverview } from '../components/sections/ServicesOverview';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { Journey } from '../components/sections/Journey';
import { Testimonials } from '../components/sections/Testimonials';
import { FaqPreview } from '../components/sections/FaqPreview';
import { ArticleCard } from '../components/cards/ArticleCard';
import { articles } from '../data/content';
import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Button } from '../components/ui/Button';

export default function HomePage() {
  return (
    <>
      <PageMeta title="Home" description="Credible is a modern New Zealand mortgage and finance brokerage offering trusted guidance for home buyers, investors and businesses." />
      <Breadcrumbs />
      <Hero />
      <ValueProps />
      <ServicesOverview />
      <WhyChooseUs />
      <Journey />
      <Testimonials />
      <section className="mx-auto max-w-7xl px-6 py-8 md:px-8 lg:px-12">
        <div className="rounded-[2rem] border border-white/10 bg-white/10 p-8 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-brand-100">Latest articles</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Practical insights for current and future borrowers</h2>
            </div>
            <Button href="/resources" variant="secondary">Browse resources</Button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.title} article={article} />
            ))}
          </div>
        </div>
      </section>
      <FaqPreview />
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 lg:px-12">
        <div className="rounded-[2rem] border border-brand-400/20 bg-gradient-to-r from-brand-500/20 to-slate-900 p-8 text-center">
          <h2 className="text-3xl font-semibold text-white">Ready to talk through your next step?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">Book a consultation and let’s build a plan that fits your goals, timing and budget.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Button href="/contact">Start the conversation</Button>
            <Button href="/about" variant="secondary">Meet the team</Button>
          </div>
        </div>
      </section>
    </>
  );
}
