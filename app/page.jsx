import Link from 'next/link';
import { Card } from 'components/card';
import { ContextAlert } from 'components/context-alert';
import { Markdown } from 'components/markdown';
import { RandomQuote } from 'components/random-quote';
import { getNetlifyContext } from 'utils';
import { articles } from './articles/data';

const contextExplainer = `
The card below is rendered on the server based on the value of \`process.env.CONTEXT\` 
([docs](https://docs.netlify.com/configure-builds/environment-variables/#build-metadata)):
`;

const preDynamicContentExplainer = `
The card content below is fetched by the client-side from \`/quotes/random\` (see file \`app/quotes/random/route.js\`) with a different quote shown on each page load:
`;

const ctx = getNetlifyContext();

export default function Page() {
    const recentArticles = articles.slice(0, 2);

    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            <section>
                <ContextAlert className="mb-6" />
                <h1 className="mb-4">Netlify Platform Starter – Next.js</h1>
                <p className="mb-6 text-lg">
                    Deploy the latest version of Next.js — including Turbopack, React Compiler, and the new caching APIs
                    — on Netlify in seconds. No configuration or custom adapter required.
                </p>
                <div className="flex flex-wrap gap-4">
                    <Link href="https://docs.netlify.com/frameworks/next-js/overview/" className="btn btn-lg sm:min-w-64">
                        Read the Docs
                    </Link>
                    <Link href="/dashboard" className="btn btn-lg sm:min-w-48 bg-white/10 text-white hover:bg-white/20">
                        View Dashboard
                    </Link>
                </div>
            </section>
            {!!ctx && (
                <section className="flex flex-col gap-4">
                    <Markdown content={contextExplainer} />
                    <RuntimeContextCard />
                </section>
            )}
            <section className="flex flex-col gap-4">
                <Markdown content={preDynamicContentExplainer} />
                <RandomQuote />
            </section>
            <section className="flex flex-col gap-6">
                <div className="flex items-baseline justify-between">
                    <h2 className="text-xl font-bold">Recent Articles</h2>
                    <Link href="/articles" className="text-sm text-primary no-underline hover:underline">
                        View all →
                    </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {recentArticles.map((article) => (
                        <Link
                            key={article.slug}
                            href={`/articles/${article.slug}`}
                            className="group no-underline block bg-white/5 hover:bg-white/8 border border-white/10 hover:border-primary/40 rounded-lg p-5 transition-all duration-300"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                {article.tags.slice(0, 2).map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-[11px] font-medium px-2 py-0.5 rounded border bg-teal-900/40 text-teal-300 border-teal-700/30"
                                    >
                                        {tag}
                                    </span>
                                ))}
                                <span className="ml-auto text-xs text-neutral-500">{article.readingTime} min read</span>
                            </div>
                            <h3 className="text-sm font-bold text-white group-hover:text-primary transition-colors duration-200 leading-snug mb-2">
                                {article.title}
                            </h3>
                            <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">{article.summary}</p>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

function RuntimeContextCard() {
    const title = `Netlify Context: running in ${ctx} mode.`;
    if (ctx === 'dev') {
        return (
            <Card title={title}>
                <p>Next.js will rebuild any page you navigate to, including static pages.</p>
            </Card>
        );
    } else {
        const now = new Date().toISOString();
        return (
            <Card title={title}>
                <p>This page was statically-generated at build time ({now}).</p>
            </Card>
        );
    }
}
