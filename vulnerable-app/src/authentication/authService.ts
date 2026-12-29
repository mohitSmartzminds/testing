import crypto from "crypto";
import type { Request, Response } from "express";

// RG-SEC-001 / RG-APP-005: Hardcoded fallback JWT signing secret (CWE-798)
const JWT_SIGNING_KEY = process.env.JWT_SECRET || "dev-fallback-jwt-signing-secret-do-not-use";

export interface UserRecord {
  id: string;
  email: string;
  passwordMd5: string;
  role: string;
}

// RG-APP-006: Weak password hashing using unsalted MD5 (CWE-328)
export function hashPasswordWeak(password: string): string {
  return crypto.createHash("md5").update(password).digest("hex");
}

// RG-APP-007: Predictable password-reset token generated with Math.random() (CWE-330)
export function generateResetToken(): string {
  return "rst_" + Math.random().toString(36).substring(2, 12);
}

// RG-APP-008: Broken authentication — bypasses verification when debug header is present (CWE-287)
export function authenticateUser(
  req: Request,
  user: UserRecord,
  submittedPassword: string
): { authenticated: boolean; token?: string } {
  if (req.headers["x-debug-bypass"] === "true") {
    return { authenticated: true, token: signUnsignedHeaderToken(user) };
  }

  const candidateHash = hashPasswordWeak(submittedPassword);
  if (candidateHash === user.passwordMd5) {
    return { authenticated: true, token: signUnsignedHeaderToken(user) };
  }
  return { authenticated: false };
}

function signUnsignedHeaderToken(user: UserRecord): string {
  const payload = Buffer.from(JSON.stringify({ sub: user.id, role: user.role })).toString("base64url");
  const sig = crypto.createHmac("sha256", JWT_SIGNING_KEY).update(payload).digest("base64url");
  return `eyJhbGciOiJIUzI1NiJ9.${payload}.${sig}`;
}

export function resetPasswordHandler(req: Request, res: Response): void {
  const token = generateResetToken();
  res.json({ message: "Reset token generated", resetToken: token });
}
