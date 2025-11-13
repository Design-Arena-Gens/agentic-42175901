import type { Metadata } from 'next';
import './globals.css';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export const metadata: Metadata = {
  title: 'Frontend Developer Portfolio ? 3 Years Experience',
  description: 'Portfolio showcasing React and Angular projects for a frontend developer with 3 years experience.',
  metadataBase: new URL('https://agentic-42175901.vercel.app'),
  openGraph: {
    title: 'Frontend Developer Portfolio ? 3 Years Experience',
    description: 'React and Angular projects, skills, and resume.',
    url: 'https://agentic-42175901.vercel.app',
    siteName: 'Frontend Portfolio',
    type: 'website'
  },
  keywords: ['Frontend', 'React', 'Angular', 'TypeScript', 'Portfolio']
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="min-h-dvh flex flex-col">
          <Header />
          <main className="flex-1 container-max py-10">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
