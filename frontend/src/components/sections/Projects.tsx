import { Section, SectionHeader } from "@/components/common";
import { ProjectList } from "@/components/sections/ProjectList";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

/** Slugs listed first, in display order. The rest follow in data order. */
const leadSlugs = ["ieee-student-branch-erp", "eventra", "tycoon-2fa-detection", "skin-ai-bot"];

function rank(project: Project): number {
  const index = leadSlugs.indexOf(project.slug);
  return index === -1 ? leadSlugs.length : index;
}

export function Projects() {
  const orderedProjects = [...projects].sort((a, b) => rank(a) - rank(b));

  return (
    <Section id="projects" containerSize="full" className="bg-transparent text-text-primary">
      <div className="section-shell section-pad-y flex flex-col gap-12">
        <SectionHeader
          reveal
          align="left"
          overline="Selected Work"
          heading="Projects"
          description="A focused set of portfolio projects spanning enterprise platforms, AI applications, scientific computing, and cybersecurity research tooling."
          overlineClassName="text-accent-gold"
          headingClassName="max-w-3xl text-text-primary"
          descriptionClassName="max-w-2xl text-text-primary/85"
          className="mb-0 max-w-3xl"
        />

        <ProjectList projects={orderedProjects} />
      </div>
    </Section>
  );
}
