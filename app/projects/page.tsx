import Link from 'next/link';
import { allProjects } from '../../lib/projects';
import { ProjectCard } from '../../components/ProjectCard';

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-gray-500 dark:text-gray-400">React and Angular highlights</p>
        </div>
        <Link href="/" className="btn-secondary">Back home</Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {allProjects.map(p => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </div>
  );
}
