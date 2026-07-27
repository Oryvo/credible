import { PageMeta } from '../components/shared/PageMeta';
import { Breadcrumbs } from '../components/shared/Breadcrumbs';
import { Section } from '../components/ui/Section';
import { ArticleCard } from '../components/cards/ArticleCard';
import { articles } from '../data/content';

export default function ResourcesPage() {
  return (
    <>
      <PageMeta title="Resources" description="Browse Credible’s latest articles and practical finance insights for New Zealand borrowers." />
      <Breadcrumbs />
      <Section eyebrow="Resources" title="Helpful articles and practical guidance" description="A growing library of notes for first home buyers, borrowers and business owners.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.title} article={article} />
          ))}
        </div>
      </Section>
    </>
  );
}
