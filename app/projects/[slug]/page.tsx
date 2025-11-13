import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allProjects, getProjectBySlug } from '../../../lib/projects';

export async function generateStaticParams() {
  return allProjects.map(p => ({ slug: p.slug }));
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return notFound();

  return (
    <article className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">{project.title}</h1>
        <Link href="/projects" className="btn-secondary">All projects</Link>
      </div>
      <div className="card p-6">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map(t => (
            <span key={t} className="px-3 py-1 rounded-full text-sm bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">{t}</span>
          ))}
        </div>
        {project.links?.length ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map(link => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="btn-primary">
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
