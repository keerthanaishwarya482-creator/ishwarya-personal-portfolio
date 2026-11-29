import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Certifications from '@/components/Certifications';
import CertificatePreviewPage from '@/components/CertificatePreviewPage';
import ProjectDetailPage from '@/components/ProjectDetailPage';
import { projects } from '@/data/projects';
import { certifications } from '@/data/certifications';
import ResumeSection from '@/components/ResumeSection';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';
import CustomCursor from '@/components/CustomCursor';
import LoadingScreen from '@/components/LoadingScreen';
import FloatingSocials from '@/components/FloatingSocials';
import { ScrollProgressBar, BackToTop } from '@/components/ScrollIndicators';
import { useTheme } from '@/hooks/usePortfolio';

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-night px-6 text-center text-paper">
      <p className="font-mono text-6xl font-bold text-gradient">404</p>
      <h1 className="font-display text-2xl font-semibold">Page not found</h1>
      <p className="max-w-sm text-sm text-slate-400">
        The page you're looking for doesn't exist in this portfolio.
      </p>
      <a href="/" className="btn-primary">
        Back to Home
      </a>
    </div>
  );
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Light-theme header tint (dark uses its own rgba in Navbar).
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--glass-header',
      theme === 'dark' ? 'rgba(5,5,16,0.72)' : 'rgba(244,245,251,0.8)'
    );
  }, [theme]);

  const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (projectMatch) {
    const project = projects.find((item) => item.id === decodeURIComponent(projectMatch[1]));
    return project ? <ProjectDetailPage project={project} /> : <NotFound />;
  }

  const certificateMatch = pathname.match(/^\/certificates\/([^/]+)\/?$/);
  if (certificateMatch) {
    const certificate = certifications.find((item) => item.id === decodeURIComponent(certificateMatch[1]));
    return certificate ? <CertificatePreviewPage cert={certificate} /> : <NotFound />;
  }

  if (pathname !== '/' && pathname !== '') return <NotFound />;

  return (
    <>
      <LoadingScreen logoInitials={profile.logoInitials} />
      <CustomCursor />
      <ScrollProgressBar />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-violet-500 focus:px-4 focus:py-2 focus:text-white">Skip to main content</a>
      <Navbar theme={theme} onToggleTheme={toggle} />
      <FloatingSocials />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Certifications />
        <ResumeSection />
        <Contact />
      </main>

      <Footer />
      <Chatbot />
      <BackToTop />
    </>
  );
}
