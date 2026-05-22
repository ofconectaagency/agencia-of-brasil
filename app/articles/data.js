export const articles = [
    {
        slug: 'netlify-blobs-storage',
        title: 'Zero-Config Object Storage with Netlify Blobs',
        summary:
            'Netlify Blobs gives your serverless functions a persistent object store without any infrastructure setup — store JSON, binaries, or arbitrary data in a single API call.',
        content: `
## What Are Netlify Blobs?

Netlify Blobs is an object storage service tightly integrated with the Netlify platform. No S3 buckets to provision, no IAM roles to configure, no environment variables to thread through your build. When you deploy to Netlify, the store is just there.

At its simplest, a blob is a key-value pair. The key is a string; the value can be anything from JSON to a raw binary buffer. You can list, get, set, and delete blobs from inside any Netlify Function, Server Action, or Edge Function.

## Creating a Store

~~~js
import { getStore } from '@netlify/blobs';

const shapes = getStore('shapes');
await shapes.setJSON('my-shape', { points: [1, 2, 3], color: '#2bdcd2' });
~~~

That's the entire setup. The \`getStore\` call resolves the right credentials automatically based on the deployment context.

## Listing Blobs

~~~js
const { blobs } = await shapes.list();
const keys = blobs.map(b => b.key);
~~~

The list API returns metadata for all blobs in the store. Pagination is built in if you have thousands of entries.

## When to Use It

Blobs are best for:

- **User-generated content**: shape data, uploaded files, cached API responses
- **Build artifacts**: pre-rendered HTML fragments, computed search indexes
- **Feature flags or configuration** that needs to survive between deploys

For relational data that needs querying by multiple fields, reach for Netlify Database instead.

## Consistency Modes

By default, blobs use eventual consistency — reads may lag slightly behind writes. For user-facing writes where you need to read your own write immediately, pass \`consistency: 'strong'\`:

~~~js
const store = getStore({ name: 'shapes', consistency: 'strong' });
~~~

This is what the Blobs demo on this site uses, so newly uploaded shapes appear immediately in the list.
`,
        tags: ['Blobs', 'Storage', 'Serverless'],
        readingTime: 4,
        publishedAt: '2025-11-14'
    },
    {
        slug: 'on-demand-revalidation',
        title: 'On-Demand Revalidation in Next.js with Netlify',
        summary:
            'Static pages are fast, but stale pages are a liability. On-demand revalidation lets you push content changes to the edge the moment your data changes — no full rebuild required.',
        content: `
## The Problem with Static Builds

Traditional static sites rebuild everything when content changes. For large sites this means multi-minute build times for a one-sentence copy fix. Incremental Static Regeneration (ISR) improved this, but time-based revalidation means content is always slightly stale.

On-demand revalidation solves this cleanly: pages are rebuilt only when you explicitly tell them to be.

## How It Works in Next.js

Next.js 15+ has first-class support for cache tags. You tag a fetch at cache time and invalidate that tag later:

~~~jsx
const data = await fetch(url, {
    next: {
        revalidate: 3600,
        tags: ['products']
    }
});
~~~

When product data changes, a Server Action or API route calls:

~~~js
import { revalidateTag } from 'next/cache';
revalidateTag('products', 'max');
~~~

The \`'max'\` cacheLife profile is new in Next.js 16 and enables background revalidation — the stale page is served until the fresh one is ready, then swapped atomically.

## Netlify's Role

This feature works because of Netlify's fine-grained cache control headers. When Next.js emits a response with \`Cache-Tag: products\`, Netlify stores that association. When the tag is invalidated, Netlify's CDN instantly removes every cached response bearing that tag across all 100+ edge nodes.

The result: pages updated in seconds, not minutes, with zero cold-start latency for end users.

## Webhook Integration Pattern

In production, you'd wire this to your CMS webhook:

~~~js
// netlify/functions/cms-webhook.js
export async function handler(event) {
    const payload = JSON.parse(event.body);
    if (payload.type === 'entry.update') {
        revalidateTag(\`entry:\${payload.model}\`);
    }
    return { statusCode: 200 };
}
~~~

Now your site updates within seconds of hitting "Publish" in your CMS.
`,
        tags: ['Caching', 'Next.js', 'Performance'],
        readingTime: 5,
        publishedAt: '2025-12-02'
    },
    {
        slug: 'edge-functions-geolocation',
        title: 'Personalized Experiences with Edge Functions and Geolocation',
        summary:
            'Edge Functions run globally, at the node closest to each user. Combined with request geolocation, they unlock routing, personalization, and compliance rules with sub-millisecond overhead.',
        content: `
## Why the Edge?

Traditional serverless functions run in a single region. A user in Tokyo hitting a function deployed in us-east-1 waits for a round-trip to Virginia before they see anything. Edge Functions eliminate that distance: your code runs in the Deno runtime at the Netlify node physically nearest to the user.

## Accessing Geolocation

Every request on Netlify's edge carries a \`context.geo\` object:

~~~js
export default async function (request, context) {
    const { country, city, latitude, longitude } = context.geo;
    // country.code === 'AU', city === 'Sydney', etc.
}
~~~

This data is resolved by Netlify's infrastructure — no third-party IP lookup services, no API keys.

## URL Rewriting by Region

The most common pattern is silently rewriting the request URL:

~~~js
export default async function (request, context) {
    const country = context.geo?.country?.code ?? 'US';
    const url = new URL(request.url);
    url.pathname = \`/regions/\${country.toLowerCase()}\${url.pathname}\`;
    return context.rewrite(url);
}
~~~

The user sees their original URL; the response comes from the region-specific route. No redirects, no flicker.

## Practical Use Cases

- **Regulatory compliance**: Serve different cookie consent banners per region
- **Pricing**: Show local currency without client-side hydration
- **Language routing**: Redirect \`/\` to \`/en/\`, \`/fr/\`, etc. based on \`Accept-Language\`
- **Content experiments**: Split traffic geographically without a third-party A/B tool

## Performance Profile

Edge Functions add roughly 1–5ms of overhead — less than a CDN cache miss. Combined with Netlify's DPR (Distributed Persistent Rendering), you get personalized content at static-site speeds.
`,
        tags: ['Edge', 'Geolocation', 'Performance'],
        readingTime: 5,
        publishedAt: '2025-12-19'
    },
    {
        slug: 'image-cdn-optimization',
        title: 'Responsive Images Without Build-Time Processing via Netlify Image CDN',
        summary:
            'Netlify Image CDN transforms images on-demand at the edge: resize, crop, convert to WebP/AVIF, and serve them through a global CDN — all without a single build step or external SaaS.',
        content: `
## The Traditional Approach

Most image optimization pipelines run at build time: a plugin resizes every asset to every needed breakpoint and generates WebP variants. This makes builds slow and ties your image set to what you anticipated at build time. New content means new builds.

Netlify Image CDN solves this with runtime transformation.

## How It Works

Every image on a Netlify site can be transformed by changing its URL:

~~~
/.netlify/images?url=/images/hero.jpg&w=800&h=600&fit=cover&fm=webp
~~~

The CDN fetches the source image, applies the transformation, caches the result at the edge, and serves it. The second request for the same parameters is served entirely from cache — no compute involved.

## Using It with Next.js

Next.js \`<Image>\` automatically leverages Netlify Image CDN when deployed to Netlify. Set the right \`sizes\` and \`priority\` props and the framework handles the URL generation:

~~~jsx
import Image from 'next/image';

export function Hero({ src, alt }) {
    return (
        <Image
            src={src}
            alt={alt}
            width={1200}
            height={630}
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
        />
    );
}
~~~

Netlify intercepts the \`next/image\` optimization requests and routes them through the CDN — no adapter required.

## Supported Transformations

| Parameter | Values | Description |
|-----------|--------|-------------|
| \`w\` | integer px | Target width |
| \`h\` | integer px | Target height |
| \`fit\` | cover, contain, fill | Resize mode |
| \`fm\` | webp, avif, jpeg, png | Output format |
| \`q\` | 1–100 | Quality |
| \`position\` | top, center, bottom, etc. | Crop anchor |

## Real Savings

Automatic WebP conversion typically reduces image payload by 25–35% versus JPEG. AVIF goes further — 40–50% — for browsers that support it. Combined with responsive sizing, a typical e-commerce product page can cut image bytes in half without any code change.
`,
        tags: ['Images', 'Performance', 'CDN'],
        readingTime: 4,
        publishedAt: '2026-01-08'
    }
];

export function getArticleBySlug(slug) {
    return articles.find((a) => a.slug === slug) ?? null;
}
