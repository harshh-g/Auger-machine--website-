import { useMemo, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

/**
 * Blog.jsx
 * - /blog -> list
 * - /blog/:slug -> single post view
 *
 * This file contains sample posts (replace with API calls as needed).
 *
 * Styling is aligned with the main theme:
 * - primary: #F37A1F
 * - rounded-2xl / rounded-3xl cards
 * - gradient CTAs
 */

const POSTS = [
  {
    slug: "choosing-the-right-auger-for-your-project",
    title: "Choosing the Right Auger for Your Project",
    date: "2025-06-12",
    author: "Admin",
    category: "Guides",
    excerpt:
      "A practical guide to selecting an auger that matches your soil type, project scale and power requirements.",
    image:
      "https://images.unsplash.com/photo-1508873699372-7ae48f9a7f07?w=1200&q=70",
    content: `
<p>Choosing the right auger is critical to project success. In this guide we'll walk through soil assessment, motor sizing, auger diameter and helix choices.</p>
<h3>Soil type and bit selection</h3>
<p>Soft soils favor larger flighting and smaller diameters for speed; rocky soils need hardened tips and slower feed rates.</p>
<ul>
  <li>Loamy soil: standard bits work well</li>
  <li>Rocky soil: reinforced tips recommended</li>
  <li>Sandy soil: consider larger flighting</li>
</ul>
<p>Contact our sales team for help choosing a model tailored to your site.</p>
    `.trim(),
  },
  {
    slug: "maintenance-tips-to-extend-machine-life",
    title: "Maintenance Tips to Extend Machine Life",
    date: "2025-05-02",
    author: "Service Team",
    category: "Maintenance",
    excerpt:
      "Simple preventative maintenance routines that dramatically increase durability and reduce downtime.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=70",
    content: `
<p>Regular maintenance reduces failures and keeps your line running. We recommend the following schedule:</p>
<ol>
  <li>Daily: visual inspection, fastener check</li>
  <li>Weekly: lubrication of bearings</li>
  <li>Monthly: tension checks and electrical inspection</li>
</ol>
<p>Our maintenance contracts cover all routine checks — <strong>ask for details</strong>.</p>
    `.trim(),
  },
  {
    slug: "automation-in-filling-lines-what-to-consider",
    title: "Automation in Filling Lines — What to Consider",
    date: "2025-03-22",
    author: "Product Team",
    category: "Automation",
    excerpt:
      "How to evaluate automation options for filling lines — speed, accuracy, footprint and serviceability.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=70",
    content: `
<p>Automating filling operations increases throughput but raises questions about changeover, upkeep and integration.</p>
<h4>Key metrics</h4>
<ul>
  <li>Throughput (units/min)</li>
  <li>Accuracy (± tolerance)</li>
  <li>Changeover time</li>
</ul>
<p>We provide turnkey automation integration — contact us for a site survey.</p>
    `.trim(),
  },
];

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return iso;
  }
}

/* -------- Blog index card -------- */
function PostCard({ post }) {
  return (
    <article className="bg-white rounded-3xl overflow-hidden shadow-lg border border-[#F37A1F]/8 hover:shadow-2xl transform hover:-translate-y-1 transition-all">
      <Link to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
        <div className="h-48 md:h-44 lg:h-52 bg-gray-100">
          <img
            loading="lazy"
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </Link>

      <div className="p-5 md:p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="text-xs text-[#F37A1F] font-bold uppercase">{post.category}</div>
          <div className="text-xs text-gray-400">{formatDate(post.date)}</div>
        </div>

        <h3 className="text-lg md:text-xl font-black text-[#111827] leading-tight mb-2">
          <Link to={`/blog/${post.slug}`} className="hover:text-[#F37A1F]">
            {post.title}
          </Link>
        </h3>

        <p className="text-sm text-[#475569] mb-4">{post.excerpt}</p>

        <div className="flex items-center justify-between">
          <Link
            to={`/blog/${post.slug}`}
            className="inline-block text-sm font-semibold text-[#F37A1F] hover:underline"
          >
            Read article →
          </Link>
          <div className="text-xs text-gray-400">By {post.author}</div>
        </div>
      </div>
    </article>
  );
}

/* -------- Single post view -------- */
function PostView({ post }) {
  const navigate = useNavigate();
  return (
    <article className="max-w-4xl mx-auto">
      <div className="mb-6">
        <div className="text-xs text-[#F37A1F] font-semibold">{post.category}</div>
        <h1 className="text-3xl md:text-4xl font-black text-[#111827] mt-2">{post.title}</h1>
        <div className="text-sm text-gray-500 mt-2">By {post.author} • {formatDate(post.date)}</div>
      </div>

      <div className="rounded-xl overflow-hidden mb-6">
        <img loading="lazy" src={post.image} alt={post.title} className="w-full h-64 object-cover" />
      </div>

      <div
        className="prose prose-sm md:prose lg:prose-lg max-w-none text-[#374151] mb-8"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="flex gap-3">
        <button onClick={() => navigate(-1)} className="px-4 py-2 rounded bg-white border hover:bg-[#FEFEFE]">
          ← Back
        </button>
        <Link to="/contact" className="px-4 py-2 rounded bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white font-semibold shadow">
          Contact Sales
        </Link>
      </div>
    </article>
  );
}

/* -------- Main Blog page component -------- */
export default function Blog() {
  const { slug } = useParams();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // categories derived from POSTS
  const categories = useMemo(() => {
    const set = new Set();
    POSTS.forEach((p) => set.add(p.category));
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter((p) => {
      if (categoryFilter !== "All" && p.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
      );
    });
  }, [query, categoryFilter]);

  // if slug present show single post
  if (slug) {
    const post = POSTS.find((p) => p.slug === slug);
    if (!post) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white py-12 pt-16">
          <div className="text-center">
            <h2 className="text-xl font-bold">Article not found</h2>
            <p className="mt-2 text-sm text-[#475569]">This article doesn't exist or has been removed.</p>
            <div className="mt-4">
              <Link to="/blog" className="px-4 py-2 rounded bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white">Back to blog</Link>
            </div>
          </div>
        </div>
      );
    }

    return (
      <main className="min-h-screen bg-gradient-to-b from-[#FEFEFE] to-white py-12 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PostView post={post} />
        </div>
      </main>
    );
  }

  // Index view
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#FEFEFE] to-white py-12 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <header className="mb-8 text-center">
          <div className="inline-block mb-3 px-4 py-1 rounded-full bg-[#F37A1F]/10 border border-[#F37A1F]/20">
            <span className="text-[#F37A1F] text-sm font-bold">INSIGHTS</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-[#111827]">From the Blog</h1>
          <p className="text-sm text-[#475569] mt-2 max-w-2xl mx-auto">
            News, tips and best practices on auger machines, filling lines and automation.
          </p>
        </header>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="flex-1 px-4 py-2 rounded-lg border focus:ring-2 focus:ring-[#F37A1F]/30 outline-none"
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border"
            >
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="text-sm text-[#475569]">
            {filtered.length} article{filtered.length !== 1 ? "s" : ""} found
          </div>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-white rounded-2xl p-6 border border-[#F37A1F]/10 shadow-sm">
            <h3 className="font-bold text-lg mb-2">Want expert advice?</h3>
            <p className="text-sm text-[#475569] mb-4">Our team can help you choose the right machine and integrate it into your line.</p>
            <Link to="/contact" className="px-5 py-3 rounded bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white font-semibold shadow">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
