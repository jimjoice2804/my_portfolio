'use client';

import { github_Projects } from '@/app/data/github_projects';
import { useState } from 'react';

function Projects() {
  const [showAll, setShowAll] = useState<boolean>(false);
  const visibleProjects = showAll
    ? github_Projects
    : github_Projects.slice(0, 3);

  return (
    <section className="w-full px-6 py-16">
      <div className="mx-auto w-full max-w-4xl">
        <h2 className="mb-8 text-5xl font-semibold underline">Projects</h2>

        <div>
          {visibleProjects.map((item) => (
            <article
              key={item.name}
              className="grid gap-6 border-b border-(--border-color) py-6 md:grid-cols-[320px_1fr_auto]"
            >
              <div className="project-preview h-48 rounded-xl border border-(--border-color)" />

              <div>
                <h3 className="text-2xl font-semibold">{item.name}</h3>

                <p className="mt-3 text-lg leading-8 opacity-75">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-(--border-color) px-3 py-1 text-sm opacity-80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={item.github_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.name} on GitHub`}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-(--border-color) text-2xl transition hover:scale-105"
              >
                ↗
              </a>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          className="mt-8 w-full rounded-xl border border-(--border-color) bg-white/5 px-6 py-4 text-lg transition hover:bg-white/10"
        >
          {showAll ? 'Show Less' : 'Show More'}
        </button>
      </div>
    </section>
  );
}

export default Projects;
