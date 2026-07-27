import { Link } from 'react-router-dom';
import { navigation } from '../../data/content';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3 md:px-8 lg:px-12">
        <div>
          <h3 className="text-lg font-semibold text-white">Credible</h3>
          <p className="mt-3 text-sm text-slate-300">Modern mortgage and finance guidance for New Zealand families, investors and business owners.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-100">Navigate</h4>
          <div className="mt-4 flex flex-col gap-2 text-sm text-slate-300">
            {navigation.slice(0, 6).map((item) => (
              <Link key={item.href} to={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-100">Contact</h4>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p>hello@credible.co.nz</p>
            <p>0800 123 456</p>
            <p>Level 3, 12 Kitchener Street, Auckland</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
