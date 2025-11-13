export function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-800">
      <div className="container-max py-8 text-sm text-gray-500 dark:text-gray-400 flex items-center justify-between">
        <p>? {new Date().getFullYear()} Frontend Developer</p>
        <p>Built with React ? Showcasing Angular & React</p>
      </div>
    </footer>
  );
}
