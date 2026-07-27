import { Link } from 'react-router-dom';
import type { ArticleItem } from '../../types';

interface ArticleCardProps {
  article: ArticleItem;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
      <p className="text-sm uppercase tracking-[0.25em] text-brand-100">{article.category}</p>
      <h3 className="mt-4 text-xl font-semibold text-white">{article.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{article.excerpt}</p>
      <Link to={article.href} className="mt-6 inline-flex text-sm font-semibold text-brand-100">
        Read article
      </Link>
    </div>
  );
}
