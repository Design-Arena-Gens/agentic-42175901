export default function ContactPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contact</h1>
        <p className="text-gray-500 dark:text-gray-400">Let?s build something great.</p>
      </div>

      <div className="card p-6">
        <p className="text-gray-700 dark:text-gray-300">Email is best. Click below to open your client with a prefilled subject.</p>
        <a className="btn-primary mt-4 inline-flex" href="mailto:frontend.dev@example.com?subject=Project%20Inquiry%20-%20Frontend%20Developer%20(3y)">Email me</a>
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-semibold">Calendly</h2>
        <p className="text-gray-700 dark:text-gray-300 mt-2">Prefer to schedule? Embed your link here.</p>
        <a className="btn-secondary mt-4 inline-flex" href="#">Add scheduling link</a>
      </div>
    </div>
  );
}
