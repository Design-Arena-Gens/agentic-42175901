export function Skills() {
  const skills = [
    { name: 'React', detail: 'Hooks, Context, Suspense, Next.js', level: 'Advanced' },
    { name: 'Angular', detail: 'Modules, RxJS, Forms, Standalone', level: 'Advanced' },
    { name: 'TypeScript', detail: 'Generics, Utility types, strict', level: 'Advanced' },
    { name: 'CSS/Tailwind', detail: 'Responsive, tokens, a11y', level: 'Advanced' },
    { name: 'Testing', detail: 'Jest, RTL, Cypress', level: 'Intermediate' },
    { name: 'Tooling', detail: 'Vite, Nx, ESLint, Prettier', level: 'Intermediate' },
  ];
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight">Skills</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((s) => (
          <div key={s.name} className="card p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">{s.name}</h3>
              <span className="text-xs bg-brand-50 dark:bg-gray-800 border border-brand-100 dark:border-gray-700 px-2 py-0.5 rounded-full">{s.level}</span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm">{s.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
