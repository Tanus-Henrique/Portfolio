import { CustomCursor } from '@/shared/components/CustomCursor';
import { Navbar } from '@/shared/components/Navbar';
import { Footer } from '@/shared/components/Footer';
import { Hero } from '@/features/hero/Hero';
import { About } from '@/features/about/About';
import { Experience } from '@/features/experience/Experience';
import { Projects } from '@/features/projects/Projects';
import { Contact } from '@/features/contact/Contact';

// Componente raiz que orquestra todas as seções do portfólio.
export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-fundo text-texto">
      <CustomCursor />
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}