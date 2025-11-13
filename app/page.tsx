import { Hero } from '../components/Hero';
import { Skills } from '../components/Skills';
import { ProjectGrid } from '../components/ProjectGrid';

export default function Page() {
  return (
    <div className="space-y-12">
      <Hero />
      <Skills />
      <ProjectGrid limit={6} />
    </div>
  );
}
