import { Link, useLocation } from 'react-router-dom';

const labels: Record<string, string> = {
  '/': 'Home',
  '/home-loans': 'Home Loans',
  '/insurance': 'Insurance',
  '/business-finance': 'Business Finance',
  '/first-home-buyers': 'First Home Buyers',
  '/property-investors': 'Property Investors',
  '/self-employed-borrowers': 'Self-Employed Borrowers',
  '/refinancing': 'Refinancing',
  '/about': 'About',
  '/resources': 'Resources',
  '/contact': 'Contact'
};

export function Breadcrumbs() {
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);
  const crumbs = parts.map((part, index) => {
    const href = `/${parts.slice(0, index + 1).join('/')}`;
    return { href, label: labels[href] ?? part.replace(/-/g, ' ') };
  });

  if (parts.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl flex-wrap gap-2 px-6 pt-8 text-sm text-slate-300 md:px-8 lg:px-12">
      <Link to="/" className="hover:text-white">Home</Link>
      {crumbs.map((crumb, index) => (
        <div key={crumb.href} className="flex items-center gap-2">
          <span>/</span>
          {index === crumbs.length - 1 ? <span className="text-white">{crumb.label}</span> : <Link to={crumb.href} className="hover:text-white">{crumb.label}</Link>}
        </div>
      ))}
    </nav>
  );
}
