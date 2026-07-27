import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';

const guide = [
  { title: 'Deposits', description: 'Understand how much you may need and what lenders typically look for.' },
  { title: 'KiwiSaver', description: 'Explore how your KiwiSaver can support your deposit and eligibility.' },
  { title: 'Pre-approval', description: 'Get clarity on your borrowing capacity before you begin house hunting.' },
  { title: 'House hunting', description: 'Know what to compare when you are narrowing your shortlist.' },
  { title: 'Making an offer', description: 'Learn how to structure your offer with confidence and care.' },
  { title: 'Settlement', description: 'Prepare for the final steps, paperwork and transfer of ownership.' }
];

export default function FirstHomeBuyersPage() {
  return (
    <>
      <PageMeta title="First Home Buyers" description="A beginner-friendly guide to buying your first home in New Zealand, from deposits to settlement." />
      <Breadcrumbs />
      <Section eyebrow="First Home Buyers" title="Your first home journey, made clearer" description="Buying a first home can feel overwhelming, but the right plan makes the process feel far more manageable.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {guide.map((item) => (
            <Card key={item.title}>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
