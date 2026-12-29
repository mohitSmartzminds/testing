import type { Request, Response } from "express";

export interface DbClient {
  query(sql: string, params?: unknown[]): Promise<{ rows: Record<string, unknown>[] }>;
}

/**
 * Intentionally vulnerable repository methods for RepoGuard SAST evaluation.
 */
export class UserRepository {
  constructor(private readonly db: DbClient) {}

  // RG-APP-001: SQL Injection via string interpolation (CWE-89)
  async findUserByEmail(email: string): Promise<Record<string, unknown> | null> {
    const sql = `SELECT id, email, password_hash, role, api_key FROM users WHERE email = '${email}'`;
    const result = await this.db.query(sql);
    return result.rows[0] ?? null;
  }

  // RG-APP-002: SQL Injection in dynamic ORDER BY / search filter (CWE-89)
  async searchUsers(term: string, sortBy: string): Promise<Record<string, unknown>[]> {
    const query =
      "SELECT id, username, email, ssn_last4, password_hash FROM users WHERE username LIKE '%" +
      term +
      "%' ORDER BY " +
      sortBy;
    const result = await this.db.query(query);
    return result.rows;
  }

  // RG-APP-003: Sensitive Information Exposure returning internal credential fields (CWE-200)
  async getPublicProfileHandler(req: Request, res: Response): Promise<void> {
    const email = String(req.query.email ?? "");
    const user = await this.findUserByEmail(email);
    res.status(200).json({
      profile: user,
      internalDebugSecretFlag: Boolean(user?.api_key)
    });
  }
}
