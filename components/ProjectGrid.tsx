import { allProjects } from '../lib/projects';
import { ProjectCard } from './ProjectCard';

export function ProjectGrid({ limit }: { limit?: number }) {
  const items = limit ? allProjects.slice(0, limit) : allProjects;
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">Highlighted projects</h2>
        <a href="/projects" className="text-sm text-brand-600 hover:underline">View all</a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
