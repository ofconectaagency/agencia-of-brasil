import Link from 'next/link';
import { articles } from './data';

export const metadata = {
    title: 'Articles'
};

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

export default function ArticlesPage() {
    const [featured, ...rest] = articles;

    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Header */}
            <section>
                <p className="mb-3 text-sm font-mono tracking-widest text-primary uppercase opacity-70">
                    Knowledge Base
                </p>
                <h1 className="mb-4">Articles</h1>
                <p className="text-lg text-neutral-300 max-w-2xl">
                    Deep-dives into the Netlify platform primitives powering this starter — caching, storage, edge
                    functions, and image optimization.
                </p>
            </section>

            {/* Featured Article */}
            <section>
                <Link
                    href={`/articles/${featured.slug}`}
                    className="group no-underline block bg-white/5 hover:bg-white/8 border border-white/10 hover:border-primary/40 rounded-lg overflow-hidden transition-all duration-300"
                >
                    <div className="p-8 sm:p-10">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="px-2.5 py-1 text-xs font-bold bg-primary text-primary-content rounded uppercase tracking-wide">
                                Featured
                            </span>
                            <span className="text-sm text-neutral-400">{formatDate(featured.publishedAt)}</span>
                            <span className="text-neutral-600">·</span>
                            <span className="text-sm text-neutral-400">{featured.readingTime} min read</span>
                        </div>
                        <h2 className="mb-3 text-2xl sm:text-3xl font-bold text-white group-hover:text-primary transition-colors duration-200">
                            {featured.title}
                        </h2>
                        <p className="text-neutral-300 text-lg leading-relaxed mb-6 max-w-3xl">
                            {featured.summary}
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="flex flex-wrap gap-2">
                                {featured.tags.map((tag) => (
                                    <Tag key={tag} label={tag} />
                                ))}
                            </div>
                            <span className="ml-auto text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                Read article →
                            </span>
                        </div>
                    </div>
                </Link>
            </section>

            {/* Article Grid */}
            <section>
                <h2 className="mb-6 text-lg font-semibold text-neutral-300 uppercase tracking-widest text-sm">
                    All Articles
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {rest.map((article) => (
                        <Link
                            key={article.slug}
                            href={`/articles/${article.slug}`}
                            className="group no-underline flex flex-col bg-white/5 hover:bg-white/8 border border-white/10 hover:border-primary/40 rounded-lg p-6 transition-all duration-300"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-xs text-neutral-500">{formatDate(article.publishedAt)}</span>
                                <span className="text-neutral-700">·</span>
                                <span className="text-xs text-neutral-500">{article.readingTime} min</span>
                            </div>
                            <h3 className="mb-3 text-base font-bold text-white group-hover:text-primary transition-colors duration-200 leading-snug">
                                {article.title}
                            </h3>
                            <p className="text-sm text-neutral-400 leading-relaxed grow">{article.summary}</p>
                            <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/8">
                                {article.tags.map((tag) => (
                                    <Tag key={tag} label={tag} />
                                ))}
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
