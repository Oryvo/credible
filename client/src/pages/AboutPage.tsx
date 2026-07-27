import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { teamMembers } from '../data/content';
import { TeamCard } from '../components/cards/TeamCard';

export default function AboutPage() {
  return (
    <>
      <PageMeta title="About" description="Learn about Credible’s mission, values and the people behind the brokerage." />
      <Breadcrumbs />
      <Section eyebrow="About Credible" title="Why Credible exists" description="We believe finance should feel clear, human and grounded in what matters most to you.">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <h3 className="text-2xl font-semibold text-white">Our story</h3>
            <p className="mt-4 text-slate-300">Credible was founded to bring a modern, client-first approach to mortgage and finance advice across New Zealand. We combine experience with empathy, helping people make big decisions without unnecessary complexity.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {['Professional', 'Transparent', 'Client-first'].map((value) => (
                <div key={value} className="rounded-2xl border border-white/10 bg-slate-900/50 p-3 text-center text-sm text-slate-200">{value}</div>
              ))}
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-brand-500/15 to-slate-900">
            <h3 className="text-2xl font-semibold text-white">Mission, Vision & Values</h3>
            <p className="mt-4 text-slate-300">Mission: to make finance guidance more accessible and trustworthy. Vision: to help clients move forward with confidence. Values: honesty, clarity, empathy and strategic thinking.</p>
          </Card>
        </div>
      </Section>
      <Section eyebrow="Meet the team" title="People who bring calm clarity to complex decisions" description="Our advisers and support team work together to make every conversation feel grounded and practical.">
        <div className="grid gap-6 md:grid-cols-3">
          {teamMembers.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </Section>
    </>
  );
}
