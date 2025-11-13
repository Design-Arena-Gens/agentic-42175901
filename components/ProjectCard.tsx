import Link from 'next/link';
import type { Project } from '../lib/projects';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="card p-5 block hover:shadow-lg transition">
      <div className="aspect-[16/9] rounded-xl bg-gray-100 dark:bg-gray-800 mb-4 flex items-center justify-center text-3xl">
        {project.emoji}
      </div>
      <h3 className="font-semibold tracking-tight">{project.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">{project.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.tags.slice(0, 3).map(t => (
          <span key={t} className="px-2 py-0.5 rounded-full text-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">{t}</span>
        ))}
      </div>
    </Link>
  );
}
