// Client-side Google Analytics 4 event dispatcher
declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

export function initGA(): void {
  if (typeof window === "undefined" || analyticsInitialized) return;
  analyticsInitialized = true;

  const trackedDepths = new Set<number>();
  const onScroll = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const depth = Math.round((window.scrollY / scrollable) * 100);
    [25, 50, 75, 90].forEach((threshold) => {
      if (depth >= threshold && !trackedDepths.has(threshold)) {
        trackedDepths.add(threshold);
        trackEvent("scroll_depth", {
          percent_scrolled: threshold,
          content_group: currentContentGroup(),
        });
      }
    });
  };

  const onClick = (event: MouseEvent) => {
    const target = event.target as Element | null;
    const link = target?.closest("a[href]") as HTMLAnchorElement | null;
    if (!link) return;

    const href = link.getAttribute("href") || "";
    const label = (link.getAttribute("aria-label") || link.textContent || "link").trim().slice(0, 80);
    const location = link.closest("header") ? "header" : link.closest("footer") ? "footer" : currentSection();

    if (/cal\.com\/productdesignwithyash/i.test(href)) {
      trackEvent("generate_lead", { lead_type: "calendar_booking", link_location: location });
    } else if (href.startsWith("mailto:")) {
      trackEvent("generate_lead", { lead_type: "email", link_location: location });
    } else if (href.startsWith("tel:")) {
      trackEvent("generate_lead", { lead_type: "phone", link_location: location });
    } else if (/resume.*\.pdf|\.pdf$/i.test(href)) {
      trackEvent("file_download", { file_name: href.split("/").pop() || "resume.pdf", link_location: location });
    } else if (/linkedin\.com/i.test(href)) {
      trackEvent("social_click", { platform: "linkedin", link_location: location });
    } else if (href.startsWith("#")) {
      trackEvent("navigation_click", { destination: href.slice(1) || "home", link_text: label, link_location: location });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("click", onClick, true);

  const seenSections = new Set<string>();
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const id = (entry.target as HTMLElement).id;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.45 && id && !seenSections.has(id)) {
        seenSections.add(id);
        trackEvent("section_view", { section_name: id });
      }
    });
  }, { threshold: [0.45] });

  const observeSections = () => {
    document.querySelectorAll<HTMLElement>("section[id], main[id], [data-analytics-section]").forEach((section) => {
      if (!section.dataset.analyticsObserved) {
        section.dataset.analyticsObserved = "true";
        sectionObserver.observe(section);
      }
    });
  };
  observeSections();
  window.setTimeout(observeSections, 1200);
}

let analyticsInitialized = false;
let lastPageView = "";
let lastPageViewAt = 0;
const recentEvents = new Map<string, number>();

function currentContentGroup(): string {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return hash || (window.location.pathname === "/" ? "portfolio_home" : window.location.pathname);
}

function currentSection(): string {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id], [data-analytics-section]"));
  const visible = sections.find((section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= window.innerHeight * 0.6 && rect.bottom >= window.innerHeight * 0.25;
  });
  return visible?.id || currentContentGroup();
}

export function trackEvent(eventName: string, params: Record<string, any> = {}): void {
  if (typeof window === "undefined") return;
  if (window.location.pathname.startsWith("/dashboard")) return;

  const signature = `${eventName}:${JSON.stringify(params)}`;
  const now = Date.now();
  if (now - (recentEvents.get(signature) || 0) < 1000) return;
  recentEvents.set(signature, now);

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
  if (window.location.pathname.startsWith("/dashboard") || /#\/?dashboard$/i.test(window.location.hash)) return;
  
  // Normalize root and hero hashes to canonical "/"
  if (path === "/#hero" || path === "/#" || path === "") {
    path = "/";
  }

  const now = Date.now();
  if (path === lastPageView && now - lastPageViewAt < 1500) return;
  lastPageView = path;
  lastPageViewAt = now;

  if (typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: path,
      page_title: document.title,
      page_location: window.location.href,
      content_group: currentContentGroup(),
    });
  }
}

// Pre-defined portfolio event helpers
export const MEASUREMENT_ID = (import.meta as any).env?.VITE_GA_MEASUREMENT_ID || "G-GK9NDQQG72";
export const trackResumeDownload = () => trackEvent("file_download", { file_name: "Yash_Ramdas_Resume.pdf", link_location: "header" });
export const trackLinkedInClick = () => trackEvent("linkedin_click", { destination: "linkedin.com/in/yash-ramdas" });
export const trackEmailClick = () => trackEvent("generate_lead", { lead_type: "email" });
export const trackCaseStudyOpen = (caseStudyId: string, title?: string) =>
  trackEvent("case_study_open", { case_study_id: caseStudyId, case_study_title: title || caseStudyId });
export const trackContactClick = (source: string = "header") => trackEvent("contact_click", { source });
export const trackExternalLink = (label: string, url: string) => trackEvent("external_link_click", { label, url });
