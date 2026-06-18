'use client';

import { useState } from 'react';

type Blog = {
  title: string;
  description: string;
  url: string;
  publishedAt?: string;
  tags?: string[];
};

const blogs: Blog[] = [
  {
    title: 'Blog title one',
    description: 'Short description about what this blog explains.',
    url: 'https://example.com',
    publishedAt: '2026-06-18',
    tags: ['Rust', 'Learning'],
  },
  {
    title: 'Blog title two',
    description: 'Short description about what this blog explains.',
    url: 'https://example.com',
    publishedAt: '2026-06-18',
    tags: ['TypeScript', 'Backend'],
  },
  {
    title: 'Blog title three',
    description: 'Short description about what this blog explains.',
    url: 'https://example.com',
    publishedAt: '2026-06-18',
    tags: ['Next.js'],
  },
  {
    title: 'Blog title four',
    description: 'Short description about what this blog explains.',
    url: 'https://example.com',
    publishedAt: '2026-06-18',
    tags: ['System Design'],
  },
];

function Blogs() {
  const [showAll, setShowAll] = useState(false);
  const visibleBlogs = showAll ? blogs : blogs.slice(0, 3);

  return (
    <section className="w-full px-6 py-16 theme-color">
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="mb-8 text-4xl font-bold tracking-tight">Blogs</h2>

        <div className="space-y-5">
          {visibleBlogs.map((blog) => (
            <article
              key={blog.title}
              className="rounded-2xl border border-(--border-color) bg-white/4 p-5 transition hover:bg-white/8"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{blog.title}</h3>

                  {blog.publishedAt && (
                    <p className="mt-1 text-sm opacity-60">
                      {blog.publishedAt}
                    </p>
                  )}
                </div>

                <a
                  href={blog.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${blog.title}`}
                  className="text-xl underline underline-offset-4"
                >
                  ↗
                </a>
              </div>

              <p className="mt-3 text-base leading-7 opacity-75">
                {blog.description}
              </p>

              {blog.tags && blog.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-(--border-color) px-3 py-1 text-sm opacity-80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        {blogs.length > 3 && (
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            className="mt-8 w-full rounded-xl border border-(--border-color) bg-white/5 px-6 py-4 text-lg transition hover:bg-white/10"
          >
            {showAll ? 'Show Less' : 'Show More'}
          </button>
        )}
      </div>
    </section>
  );
}

export default Blogs;
