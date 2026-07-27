import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { ContactForm } from '../components/forms/ContactForm';

export default function ContactPage() {
  return (
    <>
      <PageMeta title="Contact" description="Get in touch with Credible for finance, mortgage or protection guidance in New Zealand." />
      <Breadcrumbs />
      <Section eyebrow="Contact" title="Start a conversation with our team" description="We would love to hear about what you are planning next.">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <ContactForm />
          </Card>
          <Card className="bg-gradient-to-br from-brand-500/15 to-slate-900">
            <h3 className="text-2xl font-semibold text-white">Visit or get in touch</h3>
            <p className="mt-4 text-slate-300">We are based in Auckland and support clients across New Zealand. Reach out by phone, email or the form to the left.</p>
            <div className="mt-6 space-y-3 text-sm text-slate-200">
              <p>Phone: 0800 123 456</p>
              <p>Email: hello@credible.co.nz</p>
              <p>Office: Level 3, 12 Kitchener Street, Auckland</p>
              <p>Hours: Monday to Friday, 8:30am to 5:30pm</p>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-300">Map placeholder: Auckland CBD office location.</div>
          </Card>
        </div>
      </Section>
    </>
  );
}
