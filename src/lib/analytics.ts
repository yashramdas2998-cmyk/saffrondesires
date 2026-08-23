// Client-side Google Analytics 4 event dispatcher
declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

const MEASUREMENT_ID = (import.meta as any).env?.VITE_GA_MEASUREMENT_ID || "G-GK9NDQQG72";

export function initGA(): void {
  if (typeof window === "undefined" || !MEASUREMENT_ID) {
    return;
  }

  // Prevent duplicate script injection
  if (document.getElementById("ga4-script")) return;

  const script = document.createElement("script");
  script.id = "ga4-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer?.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", MEASUREMENT_ID, {
    page_path: window.location.pathname + window.location.hash,
    send_page_view: true,
  });
}

export function trackEvent(eventName: string, params: Record<string, any> = {}): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function" && MEASUREMENT_ID) {
    window.gtag("event", eventName, {
      ...params,
      timestamp: new Date().toISOString(),
    });
  }

  // Also log in development for instant feedback
  if (process.env.NODE_ENV === "development") {
    console.log(`[GA4 Event Tracked] ${eventName}`, params);
  }
}

export function trackPageView(pagePath?: string): void {
  if (typeof window === "undefined") return;
  const path = pagePath || (window.location.pathname + window.location.hash);
  if (typeof window.gtag === "function" && MEASUREMENT_ID) {
    window.gtag("config", MEASUREMENT_ID, {
      page_path: path,
      page_title: document.title,
    });
    window.gtag("event", "page_view", {
      page_path: path,
      page_title: document.title,
    });
  }
}

// Pre-defined portfolio event helpers
export const trackResumeDownload = () => trackEvent("resume_download", { file: "Yash_Ramdas_Resume.pdf" });
export const trackLinkedInClick = () => trackEvent("linkedin_click", { destination: "linkedin.com/in/yash-ramdas" });
export const trackEmailClick = () => trackEvent("email_click", { email: "Yash.ramdas2998@gmail.com" });
export const trackCaseStudyOpen = (caseStudyId: string, title?: string) =>
  trackEvent("case_study_open", { case_study_id: caseStudyId, case_study_title: title || caseStudyId });
export const trackContactClick = (source: string = "header") => trackEvent("contact_click", { source });
export const trackExternalLink = (label: string, url: string) => trackEvent("external_link_click", { label, url });
