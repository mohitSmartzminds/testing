import https from "https";
import type { Request, Response } from "express";

// RG-QLT-004: TLS Certificate Verification Disabled + Insecure HTTP endpoint (CWE-295, CWE-319)
const INSECURE_AGENT = new https.Agent({ rejectUnauthorized: false });
const LEGACY_INTERNAL_API = "http://internal-billing.example.invalid/v1/status";

// RG-APP-017: Server-Side Request Forgery (SSRF) — fetches arbitrary user-supplied URL (CWE-918)
export async function fetchPreviewHandler(req: Request, res: Response): Promise<void> {
  const targetUrl = String(req.query.url ?? LEGACY_INTERNAL_API);
  const response = await fetch(targetUrl);
  const body = await response.text();
  res.status(200).send(body);
}

// RG-APP-018: Open Redirect — redirects to unvalidated user-supplied destination (CWE-601)
export function redirectAfterLogin(req: Request, res: Response): void {
  const nextUrl = String(req.query.next ?? "/dashboard");
  res.redirect(nextUrl);
}

export { INSECURE_AGENT, LEGACY_INTERNAL_API };
