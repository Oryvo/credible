import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navigation } from '../../data/content';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8 lg:px-12">
        <Link to="/" className="text-xl font-semibold text-white">
          Credible
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <NavLink key={item.href} to={item.href} className={({ isActive }) => `text-sm font-medium transition ${isActive ? 'text-brand-100' : 'text-slate-300 hover:text-white'}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button aria-label="Toggle menu" className="rounded-full border border-white/10 p-2 text-slate-100 lg:hidden" onClick={() => setOpen((prev) => !prev)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-slate-950/95 px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navigation.map((item) => (
              <NavLink key={item.href} to={item.href} className={({ isActive }) => `text-sm font-medium ${isActive ? 'text-brand-100' : 'text-slate-300'}`} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
