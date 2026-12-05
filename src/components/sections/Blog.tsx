// src/components/sections/Blog.tsx
"use client";
import { FadeIn, SectionLabel, Badge } from "@/components/ui/FadeIn";
import { blogPosts } from "@/data/portfolio";

export default function Blog() {
  return (
    <section id="blog" className="py-32 bg-bg-2">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <SectionLabel>Insights</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
            <h2 className="font-display font-black text-4xl xl:text-5xl text-ink tracking-tight">
              Writing & Case Studies
            </h2>
            <a href="#" className="text-sm font-semibold text-violet hover:text-violet-light transition-colors duration-200 flex items-center gap-1.5">
              View all posts
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M6.5 2l4.5 4.5L6.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-5">
          {blogPosts.map((post, i) => (
            <FadeIn key={post.id} delay={i * 0.1}>
              <article className="card-base flex flex-col h-full group hover:-translate-y-1 hover:border-border-2 transition-all duration-300 overflow-hidden">
                {/* Top accent bar */}
                <div className={`h-0.5 w-full ${
                  post.tagColor === "violet" ? "bg-gradient-to-r from-violet to-violet-light" :
                  post.tagColor === "teal"   ? "bg-gradient-to-r from-teal to-teal-light" :
                  "bg-gradient-to-r from-rose to-rose/50"
                }`} />

                <div className="flex flex-col flex-1 p-6 gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={post.tagColor}>{post.tag}</Badge>
                    <span className="text-xs text-ink-3">{post.readTime}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-ink leading-snug group-hover:text-violet transition-colors duration-200">
                    {post.title}
                  </h3>

                  <p className="text-ink-2 text-sm leading-relaxed flex-1">{post.summary}</p>

                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="text-xs text-ink-3">{post.date}</span>
                    <a href="#" className="text-xs font-bold text-violet flex items-center gap-1.5 hover:gap-3 transition-all duration-200">
                      Read more
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 5.5h8M5.5 1.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </a>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
