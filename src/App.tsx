import React, { useState } from "react";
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
import { AnalyticsDashboard } from "./components/dashboard/AnalyticsDashboard";
import { trackCaseStudyOpen, trackPageView } from "./lib/analytics";

export const App: React.FC = () => {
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

  React.useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | null = null;
    const showScrollbar = () => {
      document.documentElement.classList.add("is-scrolling");
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => document.documentElement.classList.remove("is-scrolling"), 700);
    };
    window.addEventListener("scroll", showScrollbar, true);
    return () => {
      window.removeEventListener("scroll", showScrollbar, true);
      if (hideTimer) clearTimeout(hideTimer);
      document.documentElement.classList.remove("is-scrolling");
    };
  }, []);

  // Track initial page view & route changes
  React.useEffect(() => {
    trackPageView(window.location.pathname + window.location.hash);
  }, []);

  // Sync hash routing for all projects
  React.useEffect(() => {
    const handleHashChange = () => {
      trackPageView(window.location.pathname + window.location.hash);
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
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        setActiveCaseStudyId(matched.id);
        trackCaseStudyOpen(matched.id, matched.title);
      } else if (window.location.hash.toLowerCase() === "#paisapop") {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        setActiveCaseStudyId("paisapop");
        trackCaseStudyOpen("paisapop", "PaisaPop Design System");
      } else if (
        window.location.hash.toLowerCase() === "#mobius-canvas" ||
        window.location.hash.toLowerCase() === "#unified-canvas" ||
        window.location.hash.toLowerCase() === "#canvas"
      ) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        setActiveCaseStudyId("mobius-canvas");
        trackCaseStudyOpen("mobius-canvas", "Mobius Unified Canvas");
      } else if (
        window.location.hash.toLowerCase() === "#lucio" ||
        window.location.hash.toLowerCase() === "#lucio-legal" ||
        window.location.hash.toLowerCase() === "#lucio-ai"
      ) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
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
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        setActiveCaseStudyId("cms-dita");
        trackCaseStudyOpen("cms-dita", "PaaS Enterprise DITA CMS");
      } else if (
        window.location.hash.toLowerCase() === "#finova" ||
        window.location.hash.toLowerCase() === "#finova-payments" ||
        window.location.hash.toLowerCase() === "#enterprise-payments" ||
        window.location.hash.toLowerCase() === "#payments"
      ) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        setActiveCaseStudyId("finova");
        trackCaseStudyOpen("finova", "FinovaERP Enterprise Payments");
      } else if (window.location.hash.toLowerCase() === "#portfolio" || window.location.hash.toLowerCase() === "#home") {
        setActiveCaseStudyId(null);
      } else {
        // Unknown or section hashes stay on the portfolio home.
        setActiveCaseStudyId(null);
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  React.useEffect(() => {
    if (activeCaseStudyId) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [activeCaseStudyId]);

  const handleInspectProject = (project: Project) => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    window.location.hash = `#${project.id}`;
    setActiveCaseStudyId(project.id);
    trackCaseStudyOpen(project.id, project.title);
  };

  const handleCloseCaseStudy = () => {
    setActiveCaseStudyId(null);
    setSelectedProject(null);
    window.history.pushState("", document.title, window.location.pathname);
    setTimeout(() => {
      const el = document.getElementById("work");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("Yash.ramdas2998@gmail.com");
    setToastMessage("Copied email: Yash.ramdas2998@gmail.com 📋");
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentProject = projects.find((p) => p.id === activeCaseStudyId);

  // Render Analytics Dashboard View
  if (isDashboardView) {
    return (
      <InteractiveCanvasProvider>
        <AnalyticsDashboard onBackToPortfolio={() => setIsDashboardView(false)} />
      </InteractiveCanvasProvider>
    );
  }

  // Render Full Dedicated Case Study Views
  if (activeCaseStudyId === "paisapop") {
    return (
      <InteractiveCanvasProvider>
        <PaisaPopCaseStudy onBack={handleCloseCaseStudy} />
      </InteractiveCanvasProvider>
    );
  }

  if (activeCaseStudyId === "mobius-canvas") {
    return (
      <InteractiveCanvasProvider>
        <UnifiedCanvasCaseStudy onBack={handleCloseCaseStudy} />
      </InteractiveCanvasProvider>
    );
  }

  if (activeCaseStudyId === "lucio-legal") {
    return (
      <InteractiveCanvasProvider>
        <LucioCaseStudy onBack={handleCloseCaseStudy} />
      </InteractiveCanvasProvider>
    );
  }

  if (activeCaseStudyId === "cms-dita") {
    return (
      <InteractiveCanvasProvider>
        <CmsDitaCaseStudy onBack={handleCloseCaseStudy} />
      </InteractiveCanvasProvider>
    );
  }

  if (activeCaseStudyId === "finova") {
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
      <div className="relative min-h-screen bg-white text-[#0F172A] font-sans">
        {/* 1. Dynamic Water-Touch Cursor-Flow High-Density Figma Dot Grid (14px Spacing) */}
        <GridBackground gridSize={14} />

        {/* 2. Precision Section-Aware Custom Cursor & Collaborator Squad */}
        <CustomCursor />

        {/* 3. FigJam Canvas Tools */}
        <CanvasPlayground />

        {/* 4. Minimal Single-Font Header */}
        <Header />

        {/* 5. Main Canvas Content */}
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
