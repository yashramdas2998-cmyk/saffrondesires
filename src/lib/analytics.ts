// Client-side Google Analytics 4 event dispatcher
declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

export function initGA(): void {
  // Already initialized via index.html <head>
}

export function trackEvent(eventName: string, params: Record<string, any> = {}): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, {
      ...params,
      timestamp: new Date().toISOString(),
    });
  }
}

export function trackPageView(pagePath?: string): void {
  if (typeof window === "undefined") return;
  let path = pagePath || (window.location.pathname + window.location.hash);
  
  // Normalize root and hero hashes to canonical "/"
  if (path === "/#hero" || path === "/#" || path === "") {
    path = "/";
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: path,
      page_title: document.title,
      page_location: window.location.href,
    });
  }
}

// Pre-defined portfolio event helpers
export const MEASUREMENT_ID = (import.meta as any).env?.VITE_GA_MEASUREMENT_ID || "G-YM9YTWDJKM";
export const trackResumeDownload = () => trackEvent("resume_download", { file: "Yash_Ramdas_Resume.pdf" });
export const trackLinkedInClick = () => trackEvent("linkedin_click", { destination: "linkedin.com/in/yash-ramdas" });
export const trackEmailClick = () => trackEvent("email_click", { email: "Yash.ramdas2998@gmail.com" });
export const trackCaseStudyOpen = (caseStudyId: string, title?: string) =>
  trackEvent("case_study_open", { case_study_id: caseStudyId, case_study_title: title || caseStudyId });
export const trackContactClick = (source: string = "header") => trackEvent("contact_click", { source });
export const trackExternalLink = (label: string, url: string) => trackEvent("external_link_click", { label, url });
