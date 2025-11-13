import Link from 'next/link';

export default function ResumePage() {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Resume</h1>
          <p className="text-gray-500 dark:text-gray-400">Frontend Developer ? 3 years</p>
        </div>
        <Link href="/" className="btn-secondary">Back home</Link>
      </div>

      <section className="card p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold">Summary</h2>
          <p className="text-gray-700 dark:text-gray-300 mt-2">Frontend developer with 3 years of experience building performant, accessible interfaces using React, Angular, and TypeScript. Passionate about DX, testing, and scalable design systems.</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold">Skills</h2>
          <ul className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2 text-gray-700 dark:text-gray-300">
            <li>React, Next.js</li>
            <li>Angular 14+</li>
            <li>TypeScript</li>
            <li>RxJS</li>
            <li>Tailwind CSS</li>
            <li>Jest, Testing Library</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold">Experience</h2>
          <div className="mt-3 space-y-4">
            <div>
              <h3 className="font-medium">Frontend Engineer ? Product Team</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">2022 ? Present</p>
              <ul className="list-disc ml-5 mt-2 space-y-1 text-gray-700 dark:text-gray-300">
                <li>Led migration of legacy views to React and Next.js App Router.</li>
                <li>Built Angular library components shared across 3 applications.</li>
                <li>Improved performance, reducing TTI by ~30% via code splitting and memoization.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium">Frontend Developer ? Platform</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">2021 ? 2022</p>
              <ul className="list-disc ml-5 mt-2 space-y-1 text-gray-700 dark:text-gray-300">
                <li>Implemented Angular forms and reactive data flows with RxJS.</li>
                <li>Created React component library with Storybook and Tailwind.</li>
                <li>Established CI checks and unit testing patterns.</li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold">Education</h2>
          <p className="text-gray-700 dark:text-gray-300 mt-2">B.S. in Computer Science</p>
        </div>
      </section>
    </div>
  );
}
