import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('A valid email is required'),
  phone: z.string().optional(),
  subject: z.string().min(2, 'Please choose a subject'),
  message: z.string().min(10, 'Please share a bit more detail')
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      setSubmitted(true);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      {submitted && <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm text-emerald-200">Thanks — your enquiry has been received.</div>}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-slate-200">
          <span className="mb-2 block">Name</span>
          <input className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" {...register('name')} />
          {errors.name && <p className="mt-2 text-sm text-rose-300">{errors.name.message}</p>}
        </label>
        <label className="text-sm text-slate-200">
          <span className="mb-2 block">Email</span>
          <input className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" {...register('email')} />
          {errors.email && <p className="mt-2 text-sm text-rose-300">{errors.email.message}</p>}
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-slate-200">
          <span className="mb-2 block">Phone</span>
          <input className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" {...register('phone')} />
        </label>
        <label className="text-sm text-slate-200">
          <span className="mb-2 block">Subject</span>
          <select className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" {...register('subject')}>
            <option value="">Select one</option>
            <option value="Home Loan">Home Loan</option>
            <option value="Insurance">Insurance</option>
            <option value="Business Finance">Business Finance</option>
          </select>
          {errors.subject && <p className="mt-2 text-sm text-rose-300">{errors.subject.message}</p>}
        </label>
      </div>
      <label className="block text-sm text-slate-200">
        <span className="mb-2 block">Message</span>
        <textarea className="min-h-[140px] w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3" {...register('message')} />
        {errors.message && <p className="mt-2 text-sm text-rose-300">{errors.message.message}</p>}
      </label>
      <button type="submit" className="rounded-full bg-brand-500 px-6 py-3 font-semibold text-white">Submit enquiry</button>
    </form>
  );
}
