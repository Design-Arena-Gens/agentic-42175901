import Link from 'next/link';

export function Hero() {
  return (
    <section className="card p-8 sm:p-10">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Frontend Developer ? 3 Years</h1>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            I build fast, accessible web apps with <strong>React</strong> and <strong>Angular</strong>.
            I care about performance, DX, and delightful UI.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects" className="btn-primary">View projects</Link>
            <Link href="/resume" className="btn-secondary">View resume</Link>
          </div>
        </div>
        <div className="flex-1 w-full">
          <div className="aspect-video rounded-2xl bg-gradient-to-br from-brand-400 via-brand-600 to-brand-800" />
        </div>
      </div>
    </section>
  );
}
