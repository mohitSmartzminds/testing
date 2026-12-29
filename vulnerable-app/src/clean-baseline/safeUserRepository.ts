import type { Request, Response } from "express";

export interface SafeDbClient {
  query(sql: string, params: readonly unknown[]): Promise<{ rows: Record<string, unknown>[] }>;
}

/**
 * Clean baseline TypeScript repository for false-positive testing.
 * Contains zero intentional vulnerabilities.
 */
export class SafeUserRepository {
  constructor(private readonly db: SafeDbClient) {}

  async findPublicUserByEmail(email: string): Promise<Record<string, unknown> | null> {
    const normalized = email.trim().toLowerCase();
    if (!normalized || !normalized.includes("@") || normalized.length > 254) {
      return null;
    }
    const sql = "SELECT id, username, display_name FROM users WHERE email = $1";
    const result = await this.db.query(sql, [normalized]);
    return result.rows[0] ?? null;
  }

  async getPublicProfileHandler(req: Request, res: Response): Promise<void> {
    try {
      const email = typeof req.query.email === "string" ? req.query.email : "";
      const profile = await this.findPublicUserByEmail(email);
      if (!profile) {
        res.status(404).json({ error: "User not found" });
        return;
      }
      res.status(200).json({ profile });
    } catch {
      res.status(500).json({ error: "Internal server error" });
    }
  }
}
