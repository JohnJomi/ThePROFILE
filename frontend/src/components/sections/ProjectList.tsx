"use client";

import { Suspense } from "react";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ArrowRight } from "lucide-react";

import { ProjectReveal } from "@/components/sections/ProjectReveal";
import { projectCategories } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types/project";

/** "AI / ML" -> "ai-ml", used as the ?category= value. */
function toParam(category: ProjectCategory): string {
  return category.toLowerCase().replace(/[^a-z]+/g, "-");
}

function selectCategory(category: ProjectCategory | null) {
  const url = category ? `?category=${toParam(category)}` : window.location.pathname;
  // Next.js keeps useSearchParams in sync with the History API.
  window.history.pushState(null, "", url);
}

function FilteredList({
  projects,
  active,
}: {
  projects: Project[];
  active: ProjectCategory | null;
}) {
  const visible = active
    ? projects.filter((project) => project.categories.includes(active))
    : projects;
  const filters = [null, ...projectCategories];

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-3">
        {filters.map((category) => {
          const count = category
            ? projects.filter((project) => project.categories.includes(category)).length
            : projects.length;
          const selected = category === active;

          return (
            <button
              key={category ?? "all"}
              type="button"
              aria-pressed={selected}
              onClick={() => selectCategory(category)}
              className={cn(
                "cursor-pointer border px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors",
                selected
                  ? "border-accent-gold text-accent-gold"
                  : "border-border-hairline text-text-primary/72 hover:text-text-primary",
              )}
            >
              {category ?? "All"} <span className="text-text-primary/50">{count}</span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-text-primary/72">No projects in this category yet.</p>
      ) : (
        <ul className="border-t border-border-hairline">
          {visible.map((project) => (
            <li key={project.slug} className="border-b border-border-hairline">
              <ProjectReveal>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex items-center gap-6 py-6"
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <h3 className="font-heading text-2xl leading-[1.1] text-text-primary transition-colors group-hover:text-accent-gold md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="line-clamp-2 max-w-2xl text-sm leading-7 text-text-primary/85">
                      {project.description}
                    </p>
                    {project.categories.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.categories.map((category) => (
                          <span
                            key={category}
                            className="border border-border-hairline px-3 py-1 text-xs text-text-primary/85"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <ArrowRight
                    className="size-5 shrink-0 text-accent-gold transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </ProjectReveal>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ListFromUrl({ projects }: { projects: Project[] }) {
  const param = useSearchParams().get("category");
  const active = projectCategories.find((category) => toParam(category) === param) ?? null;

  return <FilteredList projects={projects} active={active} />;
}

export function ProjectList({ projects }: { projects: Project[] }) {
  // The fallback keeps the full list in the statically rendered HTML.
  return (
    <Suspense fallback={<FilteredList projects={projects} active={null} />}>
      <ListFromUrl projects={projects} />
    </Suspense>
  );
}
