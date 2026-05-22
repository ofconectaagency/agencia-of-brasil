import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Markdown } from 'components/markdown';
import { articles, getArticleBySlug } from '../data';

export async function generateStaticParams() {
    return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const article = getArticleBySlug(slug);
    if (!article) return {};
    return { title: article.title };
}

const tagColors = {
    Blobs: 'bg-teal-900/60 text-teal-300 border-teal-700/40',
    Storage: 'bg-neutral-800/60 text-neutral-300 border-neutral-600/40',
    Serverless: 'bg-blue-900/60 text-blue-300 border-blue-700/40',
    Caching: 'bg-amber-900/60 text-amber-300 border-amber-700/40',
    'Next.js': 'bg-neutral-800/60 text-neutral-300 border-neutral-600/40',
    Performance: 'bg-green-900/60 text-green-300 border-green-700/40',
    Edge: 'bg-purple-900/60 text-purple-300 border-purple-700/40',
    Geolocation: 'bg-blue-900/60 text-blue-300 border-blue-700/40',
    Images: 'bg-rose-900/60 text-rose-300 border-rose-700/40',
    CDN: 'bg-teal-900/60 text-teal-300 border-teal-700/40'
};

function Tag({ label }) {
    const cls = tagColors[label] ?? 'bg-neutral-800/60 text-neutral-300 border-neutral-600/40';
    return (
        <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded border ${cls}`}>{label}</span>
    );
}

function formatDate(iso) {
    return new Date(iso).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

export default async function ArticlePage({ params }) {
    const { slug } = await params;
    const article = getArticleBySlug(slug);
    if (!article) notFound();

    const others = articles.filter((a) => a.slug !== slug).slice(0, 2);

    return (
        <div className="flex flex-col gap-12">
            {/* Back link */}
            <Link href="/articles" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-primary no-underline transition-colors w-fit">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                All Articles
            </Link>

            {/* Article header */}
            <header>
                <div className="flex flex-wrap items-center gap-3 mb-5">
                    {article.tags.map((tag) => (
                        <Tag key={tag} label={tag} />
                    ))}
                    <span className="text-neutral-500 text-sm ml-auto">{formatDate(article.publishedAt)}</span>
                    <span className="text-neutral-600">·</span>
                    <span className="text-neutral-500 text-sm">{article.readingTime} min read</span>
                </div>
                <h1 className="mb-4">{article.title}</h1>
                <p className="text-xl text-neutral-300 leading-relaxed max-w-3xl">{article.summary}</p>
            </header>

            <hr className="border-white/10" />

            {/* Article body */}
            <article className="max-w-3xl">
                <div className="bg-white/5 rounded-lg border border-white/10 p-8 sm:p-10">
                    <Markdown content={article.content} />
                </div>
            </article>

            {/* Related articles */}
            {others.length > 0 && (
                <section>
                    <h2 className="mb-6 text-sm font-semibold text-neutral-400 uppercase tracking-widest">
                        More Articles
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {others.map((other) => (
                            <Link
                                key={other.slug}
                                href={`/articles/${other.slug}`}
                                className="group no-underline block bg-white/5 hover:bg-white/8 border border-white/10 hover:border-primary/40 rounded-lg p-6 transition-all duration-300"
                            >
                                <div className="flex gap-2 mb-2">
                                    {other.tags.slice(0, 2).map((tag) => (
                                        <Tag key={tag} label={tag} />
                                    ))}
                                </div>
                                <h3 className="text-sm font-bold text-white group-hover:text-primary transition-colors duration-200 leading-snug">
                                    {other.title}
                                </h3>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
