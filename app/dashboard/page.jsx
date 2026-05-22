import Link from 'next/link';
import { getNetlifyContext } from 'utils';
import { listShapesAction } from 'app/blobs/actions';
import quotesData from 'data/quotes.json';

export const metadata = {
    title: 'Dashboard'
};

const features = [
    {
        name: 'On-Demand Revalidation',
        href: '/revalidation',
        description: 'Cache-tag invalidation via Netlify fine-grained cache control',
        badge: 'Cache',
        badgeColor: 'text-amber-300 bg-amber-900/40 border-amber-700/30',
        icon: (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10a6 6 0 1 1 12 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M4 10H2M4 10l2-2M4 10l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        )
    },
    {
        name: 'Image CDN',
        href: '/image-cdn',
        description: 'On-demand image transforms: resize, crop, convert to WebP/AVIF',
        badge: 'CDN',
        badgeColor: 'text-blue-300 bg-blue-900/40 border-blue-700/30',
        icon: (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="7" cy="9" r="1.5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M2 14l4-3 3 2.5 3-4 4 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        )
    },
    {
        name: 'Edge Functions',
        href: '/edge',
        description: 'Geolocation routing running at the node closest to each user',
        badge: 'Edge',
        badgeColor: 'text-purple-300 bg-purple-900/40 border-purple-700/30',
        icon: (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
                <ellipse cx="10" cy="10" rx="4" ry="8" stroke="currentColor" strokeWidth="1.2" />
                <path d="M2 10h16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
        )
    },
    {
        name: 'Blobs Storage',
        href: '/blobs',
        description: 'Zero-config object store for JSON, binary, and arbitrary data',
        badge: 'Storage',
        badgeColor: 'text-teal-300 bg-teal-900/40 border-teal-700/30',
        icon: (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <ellipse cx="10" cy="6" rx="8" ry="3" stroke="currentColor" strokeWidth="1.5" />
                <path d="M2 6v4c0 1.657 3.582 3 8 3s8-1.343 8-3V6" stroke="currentColor" strokeWidth="1.5" />
                <path d="M2 10v4c0 1.657 3.582 3 8 3s8-1.343 8-3v-4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
        )
    },
    {
        name: 'Forms',
        href: '/classics',
        description: 'Serverless form handling — no backend code required',
        badge: 'Forms',
        badgeColor: 'text-rose-300 bg-rose-900/40 border-rose-700/30',
        icon: (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7 7h6M7 10h6M7 13h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
        )
    },
    {
        name: 'Middleware',
        href: '/middleware',
        description: 'Security headers and request logging via Next.js Middleware',
        badge: 'Security',
        badgeColor: 'text-green-300 bg-green-900/40 border-green-700/30',
        icon: (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M10 2l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V5l7-3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        )
    }
];

async function getStats() {
    let blobCount = 0;
    try {
        const shapes = await listShapesAction();
        blobCount = shapes.length;
    } catch {
        blobCount = 0;
    }
    return {
        blobCount,
        quoteCount: quotesData.length,
        featureCount: features.length,
        context: getNetlifyContext() ?? 'unknown'
    };
}

const contextMeta = {
    dev: { label: 'Development', color: 'text-amber-300', dot: 'bg-amber-400' },
    'deploy-preview': { label: 'Preview', color: 'text-blue-300', dot: 'bg-blue-400' },
    production: { label: 'Production', color: 'text-green-300', dot: 'bg-green-400' },
    unknown: { label: 'Unknown', color: 'text-neutral-400', dot: 'bg-neutral-500' }
};

export default async function DashboardPage() {
    const stats = await getStats();
    const ctx = contextMeta[stats.context] ?? contextMeta.unknown;
    const buildTime = new Date().toISOString();

    return (
        <div className="flex flex-col gap-10 sm:gap-14">
            {/* Header */}
            <section className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                    <p className="mb-2 text-xs font-mono tracking-[0.2em] text-primary/70 uppercase">
                        Control Panel
                    </p>
                    <h1>Platform Dashboard</h1>
                    <p className="mt-3 text-neutral-400 max-w-xl">
                        Live overview of all Netlify platform primitives active on this deployment.
                    </p>
                </div>
                <div className="flex items-center gap-2 text-sm shrink-0">
                    <span className={`inline-block w-2 h-2 rounded-full ${ctx.dot} animate-pulse`} />
                    <span className={ctx.color}>{ctx.label}</span>
                    <span className="text-neutral-600 font-mono text-xs ml-2">
                        {buildTime.replace('T', ' ').slice(0, 19)} UTC
                    </span>
                </div>
            </section>

            {/* Stats row */}
            <section>
                <h2 className="mb-4 text-xs font-semibold text-neutral-500 uppercase tracking-[0.15em]">
                    Site Metrics
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <StatCard
                        label="Blob Shapes"
                        value={stats.blobCount}
                        hint="stored objects"
                        accent="teal"
                        icon={
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <ellipse cx="9" cy="5" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M2 5v4c0 1.38 3.134 2.5 7 2.5S16 10.38 16 9V5" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M2 9v4c0 1.38 3.134 2.5 7 2.5S16 14.38 16 13V9" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                        }
                    />
                    <StatCard
                        label="Movie Quotes"
                        value={stats.quoteCount}
                        hint="in collection"
                        accent="blue"
                        icon={
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path d="M4 5h10M4 9h10M4 13h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                            </svg>
                        }
                    />
                    <StatCard
                        label="Features Active"
                        value={stats.featureCount}
                        hint="platform primitives"
                        accent="purple"
                        icon={
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path d="M9 2l1.8 5h5.2l-4.2 3.1 1.6 5L9 12l-4.4 3.1 1.6-5L2 7h5.2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                            </svg>
                        }
                    />
                    <StatCard
                        label="Deploy Context"
                        value={ctx.label}
                        isText
                        hint={`env: CONTEXT`}
                        accent="green"
                        icon={
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M9 5v4l3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        }
                    />
                </div>
            </section>

            {/* Feature matrix */}
            <section>
                <div className="flex items-baseline justify-between mb-4">
                    <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-[0.15em]">
                        Platform Features
                    </h2>
                    <span className="text-xs text-neutral-600 font-mono">{features.length} active</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {features.map((feature) => (
                        <FeatureCard key={feature.name} feature={feature} />
                    ))}
                </div>
            </section>

            {/* Quick nav */}
            <section>
                <h2 className="mb-4 text-xs font-semibold text-neutral-500 uppercase tracking-[0.15em]">
                    Quick Navigation
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <QuickLink href="/articles" label="Articles" description="Platform deep-dives and tutorials" />
                    <QuickLink href="/blobs" label="Blob Editor" description="Create and browse stored shapes" />
                    <QuickLink href="/revalidation" label="Revalidation Demo" description="Trigger on-demand cache invalidation" />
                </div>
            </section>

            {/* System info footer */}
            <section className="border-t border-white/8 pt-8">
                <h2 className="mb-4 text-xs font-semibold text-neutral-500 uppercase tracking-[0.15em]">
                    System Info
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <InfoRow label="Framework" value="Next.js App Router" />
                    <InfoRow label="Runtime" value="Node.js 22" />
                    <InfoRow label="Deploy Context" value={stats.context} />
                    <InfoRow label="Rendered" value={buildTime.replace('T', ' ').slice(0, 19) + ' UTC'} />
                </div>
            </section>
        </div>
    );
}

function StatCard({ label, value, hint, accent, isText, icon }) {
    const accentMap = {
        teal: {
            border: 'border-teal-700/25 hover:border-teal-500/40',
            iconBg: 'bg-teal-900/50 text-teal-300',
            value: 'text-teal-200'
        },
        blue: {
            border: 'border-blue-700/25 hover:border-blue-500/40',
            iconBg: 'bg-blue-900/50 text-blue-300',
            value: 'text-blue-200'
        },
        purple: {
            border: 'border-purple-700/25 hover:border-purple-500/40',
            iconBg: 'bg-purple-900/50 text-purple-300',
            value: 'text-purple-200'
        },
        green: {
            border: 'border-green-700/25 hover:border-green-500/40',
            iconBg: 'bg-green-900/50 text-green-300',
            value: 'text-green-200'
        }
    };
    const colors = accentMap[accent] ?? accentMap.teal;

    return (
        <div
            className={`bg-white/4 border ${colors.border} rounded-lg p-5 flex flex-col gap-3 transition-colors duration-200`}
        >
            <div className={`w-8 h-8 rounded-md flex items-center justify-center ${colors.iconBg}`}>{icon}</div>
            <div>
                <div
                    className={`font-mono font-bold leading-none mb-1 ${isText ? 'text-lg' : 'text-3xl'} ${colors.value}`}
                >
                    {value}
                </div>
                <div className="text-xs text-neutral-500 leading-tight">
                    <span className="text-neutral-300 font-medium">{label}</span>
                    {hint && <span className="ml-1">· {hint}</span>}
                </div>
            </div>
        </div>
    );
}

function FeatureCard({ feature }) {
    return (
        <Link
            href={feature.href}
            className="group no-underline flex gap-4 items-start bg-white/4 hover:bg-white/7 border border-white/8 hover:border-primary/30 rounded-lg p-5 transition-all duration-200"
        >
            <div className="w-9 h-9 rounded-md flex items-center justify-center bg-white/6 text-neutral-300 group-hover:text-primary group-hover:bg-primary/10 transition-colors duration-200 shrink-0">
                {feature.icon}
            </div>
            <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors duration-200 truncate">
                        {feature.name}
                    </span>
                    <span
                        className={`shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wide ${feature.badgeColor}`}
                    >
                        {feature.badge}
                    </span>
                </div>
                <p className="text-xs text-neutral-500 leading-relaxed">{feature.description}</p>
            </div>
        </Link>
    );
}

function QuickLink({ href, label, description }) {
    return (
        <Link
            href={href}
            className="group no-underline flex items-center gap-3 bg-white/4 hover:bg-white/7 border border-white/8 hover:border-primary/30 rounded-lg px-5 py-4 transition-all duration-200"
        >
            <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors duration-200">
                    {label}
                </span>
                <span className="text-xs text-neutral-500 truncate">{description}</span>
            </div>
            <svg
                className="ml-auto shrink-0 text-neutral-600 group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-200"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
            >
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </Link>
    );
}

function InfoRow({ label, value }) {
    return (
        <div className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
            <span className="text-xs text-neutral-500">{label}</span>
            <span className="text-xs font-mono text-neutral-300">{value}</span>
        </div>
    );
}
