import { Section, SectionHeader } from "@/components/common";
import { ProjectList } from "@/components/sections/ProjectList";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

/** Default display order, most attention-grabbing first. Unlisted projects go last. */
const displayOrder = [
  "proxeneta",
  "parkspot",
  "tycoon-2fa-detection",
  "hrm-research-repository",
  "arview",
  "zeroproof",
  "gnn-credit-card-fraud-detection",
  "nasa-seismic-noise-filtering-system",
  "skin-ai-bot",
  "eventra",
  "tomato-freshness-xai",
  "learnsmart",
  "spotify-music-recommendation-system",
  "health-assist",
  "ieee-student-branch-erp",
  "email-ai-classifier",
];

function rank(project: Project): number {
  const index = displayOrder.indexOf(project.slug);
  return index === -1 ? displayOrder.length : index;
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
