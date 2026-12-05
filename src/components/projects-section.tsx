"use client";

import Link from "next/link";
import { useState } from "react";
import { getFeaturedProjects, getOtherProjects, projectCategories } from "@/lib/content";
import { revealDelay } from "@/lib/reveal";
import type { Project, ProjectCategory } from "@/lib/types";
import { ExternalLink } from "./external-link";
import { TagList } from "./tag-list";

type Filter = "all" | ProjectCategory;

const featured = getFeaturedProjects();
const others = getOtherProjects();
const allProjects = [...featured, ...others];

const filters: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All", count: allProjects.length },
  ...projectCategories.map((c) => ({
    id: c.id,
    label: c.label,
    count: allProjects.filter((p) => p.categories.includes(c.id)).length,
  })),
];

const matches = (p: Project, filter: Filter) => filter === "all" || p.categories.includes(filter);

// Filtered-out projects are hidden rather than unmounted, so the scroll-reveal observer
// (which scans the page once) still sees them and animates them back in when shown.
export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const shownFeatured = featured.filter((p) => matches(p, filter));
  const shownOthers = others.filter((p) => matches(p, filter));

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="-mt-4 mb-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={active}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${
                active
                  ? "border-accent bg-accent text-accent-contrast"
                  : "border-border text-text hover:border-accent-bright hover:text-accent-bright"
              }`}
            >
              {f.label}
              <span className={`font-mono text-xs ${active ? "opacity-80" : "text-muted"}`}>{f.count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((project) => {
          const i = shownFeatured.indexOf(project);
          return <FeaturedCard key={project.slug} project={project} index={i} hidden={i === -1} />;
        })}
      </div>

      {others.length > 0 && (
        <div hidden={shownOthers.length === 0}>
          <h3 data-reveal="up" className="mt-14 font-mono text-xs uppercase tracking-widest text-muted">
            Also built
          </h3>
          <ul className="mt-4 divide-y divide-border border-t border-border">
            {others.map((project) => {
              const i = shownOthers.indexOf(project);
              return (
                <li key={project.slug} hidden={i === -1} data-reveal="up" style={revealDelay(Math.max(i, 0) * 100)} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div>
                    <p className="font-medium">
                      {project.title}
                      <span className="ml-2 font-mono text-xs text-muted">{project.kind}</span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{project.tagline}</p>
                    <div className="mt-3">
                      <TagList tags={project.tags} />
                    </div>
                  </div>
                  {project.links.github && (
                    <ExternalLink href={project.links.github} label="GitHub" />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}

function FeaturedCard({ project, index, hidden }: { project: Project; index: number; hidden: boolean }) {
  return (
    // Right-column tiles start a beat later so each row cascades
    <article hidden={hidden} data-reveal="up" style={revealDelay((Math.max(index, 0) % 2) * 150)} className="group relative flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent-bright hover:shadow-[0_18px_40px_-24px_var(--accent-glow)]">
      <p className="font-mono text-xs font-semibold text-accent-bright">{project.kind}</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">
        {/* Stretched link: the whole card opens the case study */}
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.tagline}</p>

      <ul className="mt-5 flex flex-col gap-1.5 text-sm">
        {project.highlights.map((h) => (
          <li key={h} className="flex items-center gap-2.5">
            <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <TagList tags={project.tags} />
      </div>

      <p className="mt-auto pt-6 text-sm font-medium text-accent">
        Read case study <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </p>
    </article>
  );
}
