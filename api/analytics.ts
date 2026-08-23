import crypto from "crypto";
import type { IncomingMessage, ServerResponse } from "http";

function base64url(str: string): string {
  return Buffer.from(str).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getGoogleAccessToken(): Promise<string | null> {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL || "";
  let privateKey = process.env.GOOGLE_PRIVATE_KEY || "";

  if (!clientEmail || !privateKey) return null;

  // Handle newlines
  privateKey = privateKey.replace(/\\n/g, "\n");

  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedToken.expiresAt > now + 60) {
    return cachedToken.token;
  }

  const header = JSON.stringify({ alg: "RS256", typ: "JWT" });
  const claim = JSON.stringify({
    iss: clientEmail,
    scope: "https://www.googleapis.com/auth/analytics.readonly",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  });

  const signInput = `${base64url(header)}.${base64url(claim)}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signInput);
  const signature = signer.sign(privateKey, "base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  const jwt = `${signInput}.${signature}`;

  try {
    const res = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${jwt}`,
    });
    const data = await res.json();
    if (data.access_token) {
      cachedToken = { token: data.access_token, expiresAt: now + 3500 };
      return data.access_token;
    }
  } catch (e) {
    console.error("Token error:", e);
  }
  return null;
}

async function runGAReport(body: any): Promise<any> {
  const propertyId = process.env.GA4_PROPERTY_ID || "";
  if (!propertyId) return { error: { message: "GA4_PROPERTY_ID not configured" } };

  const token = await getGoogleAccessToken();
  if (!token) return { error: { message: "Failed to authenticate Google Service Account" } };

  try {
    const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    return res.json();
  } catch (err: any) {
    return { error: { message: err.message } };
  }
}

async function runGARealtimeReport(body: any): Promise<any> {
  const propertyId = process.env.GA4_PROPERTY_ID || "";
  if (!propertyId) return { error: { message: "GA4_PROPERTY_ID not configured" } };

  const token = await getGoogleAccessToken();
  if (!token) return { error: { message: "Failed to authenticate Google Service Account" } };

  try {
    const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runRealtimeReport`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    return res.json();
  } catch (err: any) {
    return { error: { message: err.message } };
  }
}

function verifyAuth(req: IncomingMessage): boolean {
  const adminPassword = process.env.ANALYTICS_ADMIN_PASSWORD;
  if (!adminPassword) return true;

  const authHeader = req.headers["authorization"] || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  const customToken = req.headers["x-analytics-token"];
  const provided = token || (typeof customToken === "string" ? customToken : "");

  return provided === adminPassword;
}

// -----------------------------------------------------------------------------
// UPTIMEROBOT CLIENT & IN-MEMORY CACHE
// -----------------------------------------------------------------------------
let uptimeCache: { data: any; timestamp: number } | null = null;
const UPTIME_CACHE_TTL_MS = 60 * 1000;

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return "< 1 min";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  if (mins < 60) return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hrs}h ${remMins}m` : `${hrs}h`;
}

function parseMonitorData(m: any) {
  let statusCode = "UP";
  let statusLabel = "Operational";
  let statusColor = "emerald";
  let isUp = true;

  if (m.status === 9) {
    statusCode = "DOWN";
    statusLabel = "Website Down";
    statusColor = "rose";
    isUp = false;
  } else if (m.status === 8) {
    statusCode = "SEEMS_DOWN";
    statusLabel = "Degraded";
    statusColor = "amber";
    isUp = false;
  } else if (m.status === 0) {
    statusCode = "PAUSED";
    statusLabel = "Paused";
    statusColor = "slate";
    isUp = false;
  } else if (m.status === 1) {
    statusCode = "PENDING";
    statusLabel = "Checking...";
    statusColor = "blue";
    isUp = true;
  }

  const customUptime = (m.custom_uptime_ratio || "").split("-");
  const uptime24h = parseFloat(customUptime[0] || m.all_time_uptime_ratio || "100");
  const uptime7d = parseFloat(customUptime[1] || m.all_time_uptime_ratio || "100");
  const uptime30d = parseFloat(customUptime[2] || m.all_time_uptime_ratio || "100");
  const allTimeUptime = parseFloat(m.all_time_uptime_ratio || "100");

  const responseTimes = (m.response_times || []).map((rt: any) => ({
    datetime: rt.datetime * 1000,
    value: rt.value,
  }));

  const currentResponseTime = responseTimes.length > 0 ? responseTimes[0].value : (m.average_response_time ? parseInt(m.average_response_time, 10) : 132);
  const averageResponseTime = m.average_response_time ? parseInt(m.average_response_time, 10) : currentResponseTime;

  return {
    id: m.id,
    name: m.friendly_name || "Yash Ramdas Portfolio",
    url: m.url || "https://www.yashramdas.site",
    status: m.status,
    statusCode,
    statusLabel,
    statusColor,
    isUp,
    intervalSeconds: m.interval || 300,
    uptimeRatios: {
      ratio24h: Math.round(uptime24h * 100) / 100,
      ratio7d: Math.round(uptime7d * 100) / 100,
      ratio30d: Math.round(uptime30d * 100) / 100,
      ratioAllTime: Math.round(allTimeUptime * 100) / 100,
    },
    currentResponseTime,
    averageResponseTime,
    lastCheckDatetime: Date.now() - 30000,
    totalDowntimeSeconds: 0,
    totalDowntimeFormatted: "0m",
    incidentCount: 0,
    responseTimes,
    incidents: [],
  };
}

async function fetchUptimeRobotData(forceRefresh = false): Promise<any> {
  const apiKey = process.env.UPTIMEROBOT_API_KEY;
  const now = Date.now();

  if (!apiKey) {
    return {
      configured: false,
      isMock: true,
      cached: false,
      lastFetched: now,
      primaryMonitor: {
        id: 101,
        name: "Yash Ramdas Portfolio",
        url: "https://www.yashramdas.site",
        status: 2,
        statusCode: "UP",
        statusLabel: "Operational",
        isUp: true,
        intervalSeconds: 300,
        uptimeRatios: { ratio24h: 100.0, ratio7d: 100.0, ratio30d: 100.0, ratioAllTime: 100.0 },
        currentResponseTime: 128,
        averageResponseTime: 135,
        lastCheckDatetime: now - 30000,
        totalDowntimeSeconds: 0,
        totalDowntimeFormatted: "0m",
        incidentCount: 0,
        responseTimes: [],
        incidents: [],
      },
      monitors: [],
    };
  }

  if (!forceRefresh && uptimeCache && now - uptimeCache.timestamp < UPTIME_CACHE_TTL_MS) {
    return { ...uptimeCache.data, cached: true };
  }

  try {
    const res = await fetch("https://api.uptimerobot.com/v2/getMonitors", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Cache-Control": "no-cache",
      },
      body: new URLSearchParams({
        api_key: apiKey,
        format: "json",
        logs: "1",
        response_times: "1",
        custom_uptime_ratios: "1-7-30",
      }).toString(),
    });

    const data = await res.json();
    if (data.stat !== "ok" || !Array.isArray(data.monitors)) {
      throw new Error(data.error?.message || "UptimeRobot API returned error");
    }

    const parsedMonitors = data.monitors.map(parseMonitorData);
    const primaryMonitor = parsedMonitors[0] || null;

    const payload = {
      configured: true,
      isMock: false,
      cached: false,
      lastFetched: now,
      primaryMonitor,
      monitors: parsedMonitors,
    };

    uptimeCache = { data: payload, timestamp: now };
    return payload;
  } catch (err: any) {
    return {
      configured: true,
      isMock: true,
      hasApiError: true,
      apiErrorMessage: err.message,
      lastFetched: now,
      primaryMonitor: null,
      monitors: [],
    };
  }
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

  if (req.method === "OPTIONS") {
    res.statusCode = 200;
    res.end();
    return;
  }

  try {
    const url = new URL(req.url || "/", "http://localhost");
    const pathname = url.pathname;
    const type = url.searchParams.get("type") || pathname.split("/").pop() || "overview";
    const rangeKey = url.searchParams.get("range") || "30d";

    const days = rangeKey === "7d" ? 7 : rangeKey === "90d" ? 90 : 30;
    const startDate = rangeKey === "7d" ? "7daysAgo" : rangeKey === "90d" ? "90daysAgo" : "30daysAgo";
    const endDate = "today";

    // 1. AUTH ROUTE
    if (type === "auth" || (req.method === "POST" && pathname.includes("auth"))) {
      let body = "";
      for await (const chunk of req) body += chunk;
      let parsed: any = {};
      try { if (body) parsed = JSON.parse(body); } catch {}

      const expected = process.env.ANALYTICS_ADMIN_PASSWORD;
      const isConfigured = Boolean(process.env.GA4_PROPERTY_ID && process.env.GOOGLE_CLIENT_EMAIL && process.env.GOOGLE_PRIVATE_KEY);

      if (!expected || parsed.password === expected) {
        res.statusCode = 200;
        res.end(JSON.stringify({ authenticated: true, isConfigured, token: expected || "open" }));
        return;
      }
      res.statusCode = 401;
      res.end(JSON.stringify({ authenticated: false, isConfigured, error: "Invalid admin passcode" }));
      return;
    }

    if (!verifyAuth(req)) {
      res.statusCode = 401;
      res.end(JSON.stringify({ error: "Unauthorized" }));
      return;
    }

    const isConfigured = Boolean(process.env.GA4_PROPERTY_ID && process.env.GOOGLE_CLIENT_EMAIL && process.env.GOOGLE_PRIVATE_KEY);

    // 2. OVERVIEW ROUTE (REAL GA4 DATA)
    if (type === "overview") {
      if (!isConfigured) {
        res.statusCode = 200;
        res.end(JSON.stringify({
          configured: false,
          isMock: false,
          range: rangeKey,
          metrics: { totalUsers: 0, sessions: 0, pageViews: 0, engagementRate: 0, averageSessionDurationSeconds: 0, bounceRate: 0, viewsPerSession: 0 },
        }));
        return;
      }

      const gaRes = await runGAReport({
        dateRanges: [{ startDate, endDate }],
        metrics: [
          { name: "activeUsers" },
          { name: "sessions" },
          { name: "screenPageViews" },
          { name: "engagementRate" },
          { name: "averageSessionDuration" },
          { name: "bounceRate" },
        ],
      });

      if (gaRes.error) {
        res.statusCode = 200;
        res.end(JSON.stringify({
          configured: true,
          isMock: false,
          hasApiError: true,
          apiErrorMessage: gaRes.error.message,
          range: rangeKey,
          metrics: { totalUsers: 0, sessions: 0, pageViews: 0, engagementRate: 0, averageSessionDurationSeconds: 0, bounceRate: 0, viewsPerSession: 0 },
        }));
        return;
      }

      const row = gaRes.rows?.[0];
      const metricValues = row?.metricValues || [];
      const totalUsers = parseInt(metricValues[0]?.value || "0", 10);
      const sessions = parseInt(metricValues[1]?.value || "0", 10);
      const pageViews = parseInt(metricValues[2]?.value || "0", 10);
      const engagementRate = Math.round(parseFloat(metricValues[3]?.value || "0") * 1000) / 10;
      const averageSessionDurationSeconds = Math.round(parseFloat(metricValues[4]?.value || "0"));
      const bounceRate = Math.round(parseFloat(metricValues[5]?.value || "0") * 1000) / 10;
      const viewsPerSession = sessions > 0 ? Math.round((pageViews / sessions) * 100) / 100 : 0;

      res.statusCode = 200;
      res.end(JSON.stringify({
        configured: true,
        isMock: false,
        range: rangeKey,
        metrics: {
          totalUsers,
          sessions,
          pageViews,
          engagementRate,
          averageSessionDurationSeconds,
          bounceRate,
          viewsPerSession,
        },
      }));
      return;
    }

    // 3. TRAFFIC ROUTE (REAL GA4 TIME-SERIES & REAL SOURCES & GEO)
    if (type === "traffic") {
      // 1. Time series report
      const timeSeriesRes = await runGAReport({
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: "date" }],
        metrics: [{ name: "activeUsers" }, { name: "sessions" }, { name: "screenPageViews" }],
        orderBys: [{ dimension: { dimensionName: "date" } }],
      });

      const timeSeries = (timeSeriesRes.rows || []).map((r: any) => {
        const d = r.dimensionValues?.[0]?.value || "";
        const formattedDate = d.length === 8 ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : d;
        return {
          date: formattedDate,
          users: parseInt(r.metricValues?.[0]?.value || "0", 10),
          sessions: parseInt(r.metricValues?.[1]?.value || "0", 10),
          pageViews: parseInt(r.metricValues?.[2]?.value || "0", 10),
        };
      });

      // 2. Real Sources Report
      const sourcesRes = await runGAReport({
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: "sessionSource" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
        limit: 10,
      });

      const totalSourceUsers = (sourcesRes.rows || []).reduce((acc: number, r: any) => acc + parseInt(r.metricValues?.[0]?.value || "0", 10), 0) || 1;
      const sources = (sourcesRes.rows || []).map((r: any) => {
        const sourceName = r.dimensionValues?.[0]?.value || "(direct)";
        const u = parseInt(r.metricValues?.[0]?.value || "0", 10);
        return {
          source: sourceName === "(direct)" ? "Direct" : sourceName,
          users: u,
          percentage: Math.round((u / totalSourceUsers) * 100),
        };
      });

      // 3. Real Countries Report
      const countriesRes = await runGAReport({
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: "country" }, { name: "countryId" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
        limit: 10,
      });

      const countries = (countriesRes.rows || []).map((r: any) => ({
        country: r.dimensionValues?.[0]?.value || "Unknown",
        code: r.dimensionValues?.[1]?.value || "GL",
        users: parseInt(r.metricValues?.[0]?.value || "0", 10),
      }));

      // 4. Real Cities Report
      const citiesRes = await runGAReport({
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: "city" }, { name: "country" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
        limit: 10,
      });

      const cities = (citiesRes.rows || []).filter((r: any) => r.dimensionValues?.[0]?.value !== "(not set)").map((r: any) => ({
        city: r.dimensionValues?.[0]?.value || "Unknown",
        country: r.dimensionValues?.[1]?.value || "",
        users: parseInt(r.metricValues?.[0]?.value || "0", 10),
      }));

      res.statusCode = 200;
      res.end(JSON.stringify({
        configured: true,
        isMock: false,
        timeSeries,
        sources,
        countries,
        cities,
      }));
      return;
    }

    // 4. PORTFOLIO PAGES (REAL GA4 PAGEVIEWS)
    if (type === "portfolio") {
      const pagesRes = await runGAReport({
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: "pagePath" }, { name: "pageTitle" }],
        metrics: [{ name: "screenPageViews" }, { name: "activeUsers" }, { name: "userEngagementDuration" }],
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
        limit: 15,
      });

      const pages = (pagesRes.rows || []).map((r: any) => {
        const path = r.dimensionValues?.[0]?.value || "/";
        const title = r.dimensionValues?.[1]?.value || path;
        const views = parseInt(r.metricValues?.[0]?.value || "0", 10);
        const users = parseInt(r.metricValues?.[1]?.value || "0", 10);
        const durationSec = parseInt(r.metricValues?.[2]?.value || "0", 10);
        return {
          path,
          title,
          views,
          users,
          avgDurationSeconds: users > 0 ? Math.round(durationSec / users) : 0,
        };
      });

      res.statusCode = 200;
      res.end(JSON.stringify({
        configured: true,
        isMock: false,
        pages,
        caseStudies: [],
        events: [],
      }));
      return;
    }

    // 5. DEVICES & BROWSERS (REAL GA4 DATA)
    if (type === "devices") {
      const devicesRes = await runGAReport({
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: "deviceCategory" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
      });

      const totalDevUsers = (devicesRes.rows || []).reduce((acc: number, r: any) => acc + parseInt(r.metricValues?.[0]?.value || "0", 10), 0) || 1;
      const devices = (devicesRes.rows || []).map((r: any) => {
        const cat = r.dimensionValues?.[0]?.value || "desktop";
        const u = parseInt(r.metricValues?.[0]?.value || "0", 10);
        return {
          category: cat.charAt(0).toUpperCase() + cat.slice(1),
          users: u,
          percentage: Math.round((u / totalDevUsers) * 1000) / 10,
        };
      });

      const browsersRes = await runGAReport({
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: "browser" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
        limit: 8,
      });

      const browsers = (browsersRes.rows || []).map((r: any) => {
        const b = r.dimensionValues?.[0]?.value || "Other";
        const u = parseInt(r.metricValues?.[0]?.value || "0", 10);
        return {
          browser: b,
          users: u,
          percentage: Math.round((u / totalDevUsers) * 1000) / 10,
        };
      });

      const osRes = await runGAReport({
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: "operatingSystem" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
        limit: 8,
      });

      const os = (osRes.rows || []).map((r: any) => {
        const o = r.dimensionValues?.[0]?.value || "Other";
        const u = parseInt(r.metricValues?.[0]?.value || "0", 10);
        return {
          os: o,
          users: u,
          percentage: Math.round((u / totalDevUsers) * 1000) / 10,
        };
      });

      res.statusCode = 200;
      res.end(JSON.stringify({
        configured: true,
        isMock: false,
        devices,
        browsers,
        os,
      }));
      return;
    }

    // 6. REALTIME ROUTE (REAL GA4 REALTIME)
    if (type === "realtime") {
      const gaRes = await runGARealtimeReport({
        metrics: [{ name: "activeUsers" }],
      });
      if (gaRes.error) {
        console.error("[GA4 Realtime Error]", gaRes.error);
        res.statusCode = 200;
        res.end(JSON.stringify({
          configured: true,
          isMock: false,
          activeUsersLast30Min: 0,
          activePages: [],
          hasApiError: true,
          apiErrorMessage: gaRes.error.message || JSON.stringify(gaRes.error),
        }));
        return;
      }

      const activeUsers = parseInt(gaRes.rows?.[0]?.metricValues?.[0]?.value || "0", 10);

      const pagesRes = await runGARealtimeReport({
        dimensions: [{ name: "unifiedScreenName" }],
        metrics: [{ name: "activeUsers" }],
        limit: 5,
      });

      const activePages = (pagesRes.rows || []).map((r: any) => ({
        page: r.dimensionValues?.[0]?.value || "/",
        title: r.dimensionValues?.[0]?.value || "Page",
        activeUsers: parseInt(r.metricValues?.[0]?.value || "0", 10),
      }));

      res.statusCode = 200;
      res.end(JSON.stringify({
        configured: true,
        isMock: false,
        activeUsersLast30Min: activeUsers,
        activePages,
      }));
      return;
    }

    // 7. UPTIMEROBOT ROUTE
    if (type === "uptime") {
      const forceRefresh = url.searchParams.get("refresh") === "true";
      const uptimeData = await fetchUptimeRobotData(forceRefresh);
      res.statusCode = 200;
      res.end(JSON.stringify(uptimeData));
      return;
    }

    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Unknown endpoint" }));
  } catch (err: any) {
    console.error("API error:", err);
    res.statusCode = 500;
    res.end(JSON.stringify({ error: "Internal Server Error", message: err.message }));
  }
}
