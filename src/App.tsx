import React, { useState, useRef } from "react";
import { GridBackground } from "./components/canvas/GridBackground";
import { CustomCursor } from "./components/canvas/CustomCursor";
import { CanvasPlayground } from "./components/canvas/CanvasPlayground";
import { Header } from "./components/layout/Header";
import { Hero } from "./sections/Hero";
import { TechStack } from "./sections/TechStack";
import { ProjectList } from "./sections/ProjectList";
import { ProjectModal } from "./sections/ProjectModal";
import { About } from "./sections/About";
import { Testimonials } from "./sections/Testimonials";
import { ExperienceSection } from "./sections/Experience";
import { Contact } from "./sections/Contact";
import { Toast } from "./components/ui/Toast";
import { projects } from "./data/projects";
import { Project } from "./types/portfolio";
import { PaisaPopCaseStudy } from "./components/case-study/PaisaPopCaseStudy";
import { UnifiedCanvasCaseStudy } from "./components/case-study/UnifiedCanvasCaseStudy";
import { LucioCaseStudy } from "./components/case-study/LucioCaseStudy";
import { CmsDitaCaseStudy } from "./components/case-study/CmsDitaCaseStudy";
import { FinovaCaseStudy } from "./components/case-study/FinovaCaseStudy";
import { UniversalCaseStudy } from "./components/case-study/UniversalCaseStudy";
import { InteractiveCanvasProvider } from "./components/canvas/InteractiveCanvasProvider";
import { SplashScreen } from "./components/canvas/SplashScreen";
import { AnalyticsDashboard } from "./components/dashboard/AnalyticsDashboard";
import { trackEmailClick, trackCaseStudyOpen, trackPageView } from "./lib/analytics";

export const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDashboardView, setIsDashboardView] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return (
      window.location.pathname.startsWith("/dashboard") ||
      window.location.hash.toLowerCase() === "#dashboard" ||
      window.location.hash.toLowerCase() === "#/dashboard"
    );
  });

  // Track initial page view & route changes
  React.useEffect(() => {
    trackPageView(window.location.pathname + window.location.hash);
  }, []);

  // Sync hash routing for all projects (e.g. #paisapop, #mobius-canvas, #unified-canvas, #lucio, #cms, #finova, #dashboard, etc.)
  React.useEffect(() => {
    const handleHashChange = () => {
      trackPageView(window.location.pathname + window.location.hash);
      // Check dashboard
      if (
        window.location.pathname.startsWith("/dashboard") ||
        window.location.hash.toLowerCase() === "#dashboard" ||
        window.location.hash.toLowerCase() === "#/dashboard"
      ) {
        setIsDashboardView(true);
        setActiveCaseStudyId(null);
        return;
      } else {
        setIsDashboardView(false);
      }

      const rawHash = window.location.hash.toLowerCase().replace(/^#\/?(project\/)?/, "");
      const matched = projects.find((p) => p.id.toLowerCase() === rawHash);
      if (matched) {
        setActiveCaseStudyId(matched.id);
        trackCaseStudyOpen(matched.id, matched.title);
      } else if (window.location.hash.toLowerCase() === "#paisapop") {
        setActiveCaseStudyId("paisapop");
        trackCaseStudyOpen("paisapop", "PaisaPop Design System");
      } else if (
        window.location.hash.toLowerCase() === "#mobius-canvas" ||
        window.location.hash.toLowerCase() === "#unified-canvas" ||
        window.location.hash.toLowerCase() === "#canvas"
      ) {
        setActiveCaseStudyId("mobius-canvas");
        trackCaseStudyOpen("mobius-canvas", "Mobius Unified Canvas");
      } else if (
        window.location.hash.toLowerCase() === "#lucio" ||
        window.location.hash.toLowerCase() === "#lucio-legal" ||
        window.location.hash.toLowerCase() === "#lucio-ai"
      ) {
        setActiveCaseStudyId("lucio-legal");
        trackCaseStudyOpen("lucio-legal", "Lucio AI Legal Copilot");
      } else if (
        window.location.hash.toLowerCase() === "#cms" ||
        window.location.hash.toLowerCase() === "#cms-dita" ||
        window.location.hash.toLowerCase() === "#dita" ||
        window.location.hash.toLowerCase() === "#ved" ||
        window.location.hash.toLowerCase() === "#paas" ||
        window.location.hash.toLowerCase() === "#paas-promptops" ||
        window.location.hash.toLowerCase() === "#promptops"
      ) {
        setActiveCaseStudyId("cms-dita");
        trackCaseStudyOpen("cms-dita", "PaaS Enterprise DITA CMS");
      } else if (
        window.location.hash.toLowerCase() === "#finova" ||
        window.location.hash.toLowerCase() === "#finova-payments" ||
        window.location.hash.toLowerCase() === "#enterprise-payments" ||
        window.location.hash.toLowerCase() === "#payments" ||
        window.location.hash.toLowerCase() === "#approval"
      ) {
        setActiveCaseStudyId("finova");
        trackCaseStudyOpen("finova", "Finova Enterprise Payments");
      }
    };
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("popstate", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("popstate", handleHashChange);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("Yash.ramdas2998@gmail.com");
    trackEmailClick();
    setToastMessage("Email copied to clipboard: Yash.ramdas2998@gmail.com");
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const lastProjectRef = useRef<string | null>(null);

  const handleInspectProject = (project: Project) => {
    lastProjectRef.current = project.id;
    setActiveCaseStudyId(project.id);
    trackCaseStudyOpen(project.id, project.title);
    window.location.hash = project.id;
  };

  const handleCloseCaseStudy = () => {
    const targetId = activeCaseStudyId || lastProjectRef.current;
    setActiveCaseStudyId(null);
    window.history.pushState(null, "", window.location.pathname);

    // Instantly jump directly focused to THAT SPECIFIC PROJECT CARD (zero scroll sweep)
    requestAnimationFrame(() => {
      if (targetId) {
        const cardEl =
          document.getElementById(`project-${targetId}`) ||
          document.getElementById(targetId) ||
          (targetId === "paisapop" ? document.getElementById("project-paisapop") : null) ||
          (targetId === "finova" ? document.getElementById("project-finova") : null) ||
          (targetId === "lucio-legal" || targetId === "lucio" ? document.getElementById("project-lucio-legal") : null) ||
          (targetId === "mobius-canvas" || targetId === "canvas" || targetId === "unified-canvas" ? document.getElementById("project-mobius-canvas") : null) ||
          (targetId === "cms-dita" || targetId === "cms" ? document.getElementById("project-cms-dita") : null);

        if (cardEl) {
          cardEl.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "center" });
          return;
        }
      }

      const workEl = document.getElementById("work") || document.getElementById("projects");
      if (workEl) {
        workEl.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
      } else {
        window.scrollTo({ top: window.innerHeight * 2.2, behavior: "instant" as ScrollBehavior });
      }
    });
  };

  if (isDashboardView) {
    return (
      <AnalyticsDashboard
        onBackToPortfolio={() => {
          setIsDashboardView(false);
          window.history.pushState(null, "", "/");
        }}
      />
    );
  }

  // Find active project data
  const currentProject = projects.find((p) => p.id === activeCaseStudyId) || projects[0];

  if (activeCaseStudyId === "paisapop") {
    return (
      <InteractiveCanvasProvider>
        <PaisaPopCaseStudy onBack={handleCloseCaseStudy} />
      </InteractiveCanvasProvider>
    );
  }

  if (
    activeCaseStudyId === "paisapop-v2" ||
    activeCaseStudyId === "mobius-canvas" ||
    activeCaseStudyId === "unified-canvas" ||
    activeCaseStudyId === "canvas"
  ) {
    return (
      <InteractiveCanvasProvider>
        <UnifiedCanvasCaseStudy onBack={handleCloseCaseStudy} />
      </InteractiveCanvasProvider>
    );
  }

  if (activeCaseStudyId === "lucio-legal" || activeCaseStudyId === "lucio") {
    return (
      <InteractiveCanvasProvider>
        <LucioCaseStudy onBack={handleCloseCaseStudy} />
      </InteractiveCanvasProvider>
    );
  }

  if (
    activeCaseStudyId === "cms-dita" ||
    activeCaseStudyId === "cms" ||
    activeCaseStudyId === "dita" ||
    activeCaseStudyId === "ved"
  ) {
    return (
      <InteractiveCanvasProvider>
        <CmsDitaCaseStudy onBack={handleCloseCaseStudy} />
      </InteractiveCanvasProvider>
    );
  }

  if (
    activeCaseStudyId === "finova" ||
    activeCaseStudyId === "finova-payments" ||
    activeCaseStudyId === "enterprise-payments" ||
    activeCaseStudyId === "payments" ||
    activeCaseStudyId === "approval"
  ) {
    return (
      <InteractiveCanvasProvider>
        <FinovaCaseStudy onBack={handleCloseCaseStudy} />
      </InteractiveCanvasProvider>
    );
  }

  if (activeCaseStudyId && currentProject) {
    return (
      <InteractiveCanvasProvider>
        <UniversalCaseStudy project={currentProject} onBack={handleCloseCaseStudy} />
      </InteractiveCanvasProvider>
    );
  }

  return (
    <InteractiveCanvasProvider>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <div className="relative min-h-screen bg-white text-[#0F172A] font-sans">
        {/* 1. Dynamic Water-Touch Cursor-Flow High-Density Figma Dot Grid (14px Spacing) */}
        <GridBackground gridSize={14} />

        {/* 2. Precision Section-Aware Custom Cursor & Collaborator Squad */}
        <CustomCursor />

        {/* 3. FigJam Canvas Tools (Select, Doodle, Shapes, Palette Remixer, Hide Option) */}
        <CanvasPlayground />

        {/* 4. Minimal Single-Font Header with Smooth Scroll-Collapse Animation */}
        <Header />

        {/* 5. Main Canvas Content (Hero In-Situ Figma Frame Intro) */}
        <main className="relative z-10 bg-transparent">
          <Hero
            onExploreWork={() => handleScrollToSection("work")}
            onOpenContact={() => handleScrollToSection("contact")}
          />

          <TechStack />

          <ProjectList
            projects={projects}
            onInspectProject={handleInspectProject}
          />

          <About />

          <ExperienceSection />

          <Testimonials />

          <Contact onCopyEmail={handleCopyEmail} />
        </main>

        {/* 6. Case Study Inspection Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={handleInspectProject}
          allProjects={projects}
        />

        {/* 7. Notification Toast */}
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setToastMessage(null)}
        />
      </div>
    </InteractiveCanvasProvider>
  );
};

export default App;
