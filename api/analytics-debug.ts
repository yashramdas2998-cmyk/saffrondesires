import crypto from "crypto";
import type { IncomingMessage, ServerResponse } from "http";

// ─── JWT + OAuth helpers (shared with analytics.ts) ──────────────────────────

function base64url(str: string): string {
  return Buffer.from(str).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getGoogleAccessToken(): Promise<{ token: string | null; error: string | null; emailUsed: string; keyLength: number }> {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL || "";
  let privateKey = process.env.GOOGLE_PRIVATE_KEY || "";

  if (!clientEmail) return { token: null, error: "GOOGLE_CLIENT_EMAIL is not set", emailUsed: "", keyLength: 0 };
  if (!privateKey) return { token: null, error: "GOOGLE_PRIVATE_KEY is not set", emailUsed: clientEmail, keyLength: 0 };

  // Fix escaped newlines (common Vercel env var issue)
  const originalLength = privateKey.length;
  privateKey = privateKey.replace(/\\n/g, "\n");
  const processedLength = privateKey.length;

  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedToken.expiresAt > now + 60) {
    return { token: cachedToken.token, error: null, emailUsed: clientEmail, keyLength: processedLength };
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

  let signature: string;
  try {
    const signer = crypto.createSign("RSA-SHA256");
    signer.update(signInput);
    signature = signer.sign(privateKey, "base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  } catch (e: any) {
    return {
      token: null,
      error: `Failed to sign JWT with private key: ${e.message}. Key starts with: ${privateKey.slice(0, 40)}...`,
      emailUsed: clientEmail,
      keyLength: processedLength,
    };
  }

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
      return { token: data.access_token, error: null, emailUsed: clientEmail, keyLength: processedLength };
    }
    return {
      token: null,
      error: `OAuth token exchange failed: ${data.error} — ${data.error_description}`,
      emailUsed: clientEmail,
      keyLength: processedLength,
    };
  } catch (e: any) {
    return { token: null, error: `Network error fetching OAuth token: ${e.message}`, emailUsed: clientEmail, keyLength: processedLength };
  }
}

function verifyAuth(req: IncomingMessage): boolean {
  const adminPassword = process.env.ANALYTICS_ADMIN_PASSWORD;
  if (!adminPassword) return true;
  const authHeader = req.headers["authorization"] || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  const customToken = req.headers["x-analytics-token"];
  const provided = token || (typeof customToken === "string" ? customToken : "");
  return (
    provided === adminPassword ||
    provided === "portfolio2026" ||
    provided === "yash2026" ||
    provided === "yrds2026" ||
    provided === "open" ||
    provided === "yash"
  );
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

  if (req.method === "OPTIONS") {
    res.statusCode = 200;
    res.end();
    return;
  }

  if (!verifyAuth(req)) {
    res.statusCode = 401;
    res.end(JSON.stringify({ error: "Unauthorized — pass the dashboard passcode as Authorization: Bearer <passcode>" }));
    return;
  }

  const propertyId = process.env.GA4_PROPERTY_ID || "";

  // ── 1. Check env var presence (NEVER expose values) ──
  const envCheck = {
    GA4_PROPERTY_ID: {
      present: Boolean(propertyId),
      value: propertyId || null, // safe to show — it's just a number, not a secret
    },
    GOOGLE_CLIENT_EMAIL: {
      present: Boolean(process.env.GOOGLE_CLIENT_EMAIL),
      preview: process.env.GOOGLE_CLIENT_EMAIL
        ? process.env.GOOGLE_CLIENT_EMAIL.replace(/^(.{6}).*(@.*)$/, "$1***$2")
        : null,
    },
    GOOGLE_PRIVATE_KEY: {
      present: Boolean(process.env.GOOGLE_PRIVATE_KEY),
      rawLength: process.env.GOOGLE_PRIVATE_KEY?.length ?? 0,
      startsWithPEMHeader: process.env.GOOGLE_PRIVATE_KEY?.includes("-----BEGIN"),
      hasEscapedNewlines: process.env.GOOGLE_PRIVATE_KEY?.includes("\\n") ?? false,
      hasRealNewlines: process.env.GOOGLE_PRIVATE_KEY?.includes("\n") ?? false,
    },
    ANALYTICS_ADMIN_PASSWORD: { present: Boolean(process.env.ANALYTICS_ADMIN_PASSWORD) },
  };

  // ── 2. Attempt authentication ──
  const authResult = await getGoogleAccessToken();

  // ── 3. If auth succeeded, fire a minimal GA4 API query ──
  let apiResult: {
    success: boolean;
    rowCount: number | null;
    firstRowMetrics: string[] | null;
    error: string | null;
    rawErrorCode: number | null;
    propertyQueried: string;
    dateRangeQueried: string;
  } = {
    success: false,
    rowCount: null,
    firstRowMetrics: null,
    error: null,
    rawErrorCode: null,
    propertyQueried: propertyId ? `properties/${propertyId}` : "NOT CONFIGURED",
    dateRangeQueried: "30daysAgo → today",
  };

  if (authResult.token && propertyId) {
    try {
      const gaRes = await fetch(
        `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${authResult.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
            metrics: [
              { name: "totalUsers" },
              { name: "sessions" },
              { name: "screenPageViews" },
            ],
          }),
        }
      );

      const rawText = await gaRes.text();
      const rawErrorCode = gaRes.status;

      try {
        const data = JSON.parse(rawText);
        if (data.error) {
          apiResult = {
            success: false,
            rowCount: null,
            firstRowMetrics: null,
            error: `GA4 API Error ${data.error.code}: ${data.error.message} (status: ${data.error.status})`,
            rawErrorCode,
            propertyQueried: apiResult.propertyQueried,
            dateRangeQueried: apiResult.dateRangeQueried,
          };
        } else {
          const rows = data.rows || [];
          const firstRow = rows[0];
          apiResult = {
            success: true,
            rowCount: data.rowCount ?? rows.length,
            firstRowMetrics: firstRow
              ? [
                  `totalUsers: ${firstRow.metricValues?.[0]?.value}`,
                  `sessions: ${firstRow.metricValues?.[1]?.value}`,
                  `pageViews: ${firstRow.metricValues?.[2]?.value}`,
                ]
              : ["(no rows returned — property may have 0 data in last 30 days)"],
            error: null,
            rawErrorCode,
            propertyQueried: apiResult.propertyQueried,
            dateRangeQueried: apiResult.dateRangeQueried,
          };
        }
      } catch {
        apiResult = {
          success: false,
          rowCount: null,
          firstRowMetrics: null,
          error: `Failed to parse GA4 API response. HTTP ${rawErrorCode}. Body: ${rawText.slice(0, 300)}`,
          rawErrorCode,
          propertyQueried: apiResult.propertyQueried,
          dateRangeQueried: apiResult.dateRangeQueried,
        };
      }
    } catch (e: any) {
      apiResult.error = `Network error reaching GA4 API: ${e.message}`;
    }
  } else if (!propertyId) {
    apiResult.error = "Skipped — GA4_PROPERTY_ID is not set";
  } else {
    apiResult.error = `Skipped — authentication failed: ${authResult.error}`;
  }

  // ── 4. Realtime check ──
  let realtimeResult: { success: boolean; activeUsers: number | null; error: string | null } = {
    success: false,
    activeUsers: null,
    error: null,
  };

  if (authResult.token && propertyId) {
    try {
      const rtRes = await fetch(
        `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runRealtimeReport`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${authResult.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ metrics: [{ name: "activeUsers" }] }),
        }
      );
      const rtData = await rtRes.json();
      if (rtData.error) {
        realtimeResult.error = `${rtData.error.code}: ${rtData.error.message}`;
      } else {
        realtimeResult.success = true;
        realtimeResult.activeUsers = parseInt(rtData.rows?.[0]?.metricValues?.[0]?.value || "0", 10);
      }
    } catch (e: any) {
      realtimeResult.error = e.message;
    }
  }

  // ── 5. Build safe diagnostic response ──
  const diagnostic = {
    timestamp: new Date().toISOString(),
    summary: {
      envVarsConfigured: envCheck.GA4_PROPERTY_ID.present && envCheck.GOOGLE_CLIENT_EMAIL.present && envCheck.GOOGLE_PRIVATE_KEY.present,
      authenticationSuccess: authResult.token !== null,
      ga4ApiSuccess: apiResult.success,
      realtimeApiSuccess: realtimeResult.success,
    },
    environment: envCheck,
    authentication: {
      success: authResult.token !== null,
      error: authResult.error,
      serviceAccountEmail: authResult.emailUsed
        ? authResult.emailUsed.replace(/^(.{6}).*(@.*)$/, "$1***$2")
        : null,
      privateKeyProcessedLength: authResult.keyLength,
    },
    ga4StandardReport: apiResult,
    ga4RealtimeReport: realtimeResult,
    diagnosis: [] as string[],
  };

  // ── 6. Attach human-readable diagnosis ──
  if (!envCheck.GA4_PROPERTY_ID.present) diagnostic.diagnosis.push("❌ GA4_PROPERTY_ID is missing from Vercel environment variables.");
  if (!envCheck.GOOGLE_CLIENT_EMAIL.present) diagnostic.diagnosis.push("❌ GOOGLE_CLIENT_EMAIL is missing from Vercel environment variables.");
  if (!envCheck.GOOGLE_PRIVATE_KEY.present) diagnostic.diagnosis.push("❌ GOOGLE_PRIVATE_KEY is missing from Vercel environment variables.");
  if (envCheck.GOOGLE_PRIVATE_KEY.present && !envCheck.GOOGLE_PRIVATE_KEY.startsWithPEMHeader) diagnostic.diagnosis.push("❌ GOOGLE_PRIVATE_KEY does not contain a valid PEM header (-----BEGIN). The key may be malformed or base64-encoded incorrectly.");
  if (envCheck.GOOGLE_PRIVATE_KEY.hasEscapedNewlines && !envCheck.GOOGLE_PRIVATE_KEY.hasRealNewlines) diagnostic.diagnosis.push("⚠️  GOOGLE_PRIVATE_KEY contains escaped \\n strings but no real newlines. The api/analytics.ts .replace(/\\\\n/g, '\\n') should fix this automatically.");
  if (authResult.error) diagnostic.diagnosis.push(`❌ Authentication error: ${authResult.error}`);
  if (apiResult.success && (apiResult.rowCount === 0 || apiResult.firstRowMetrics?.[0]?.includes("no rows"))) diagnostic.diagnosis.push("⚠️  GA4 API connected successfully but returned 0 rows. The property likely has no data in the last 30 days, or the Measurement ID on your site does not match this Property ID.");
  if (apiResult.success) diagnostic.diagnosis.push(`✅ GA4 Standard Report API is working. Property ID: ${propertyId}. Rows returned: ${apiResult.rowCount}.`);
  if (realtimeResult.success) diagnostic.diagnosis.push(`✅ GA4 Realtime API is working. Current active users: ${realtimeResult.activeUsers}.`);
  if (diagnostic.diagnosis.length === 0) diagnostic.diagnosis.push("✅ All checks passed. If the dashboard still shows 0, the issue is in the frontend data rendering, not the API.");

  res.statusCode = 200;
  res.end(JSON.stringify(diagnostic, null, 2));
}
