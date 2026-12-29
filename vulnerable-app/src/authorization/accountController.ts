import express, { type Request, type Response } from "express";

const router = express.Router();

interface InvoiceRecord {
  id: string;
  ownerId: string;
  amountCents: number;
  ibanLast4: string;
}

const INVOICES = new Map<string, InvoiceRecord>();

// RG-APP-010: Insecure Direct Object Reference (IDOR) — no ownership verification (CWE-639)
router.get("/api/invoices/:invoiceId", (req: Request, res: Response) => {
  const invoice = INVOICES.get(req.params.invoiceId);
  if (!invoice) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(invoice);
});

// RG-APP-011: Missing Authorization Check on administrative delete route (CWE-862)
router.delete("/api/admin/users/:userId", (req: Request, res: Response) => {
  const targetUserId = req.params.userId;
  res.json({ deletedUserId: targetUserId, performedBy: "unverified-caller" });
});

export default router;
