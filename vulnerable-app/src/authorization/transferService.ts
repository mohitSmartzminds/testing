export interface AccountStore {
  getBalance(accountId: string): Promise<number>;
  setBalance(accountId: string, nextBalance: number): Promise<void>;
}

// RG-APP-012: Race Condition (TOCTOU) — balance check and update without atomic lock/transaction (CWE-362)
export async function withdrawFunds(
  store: AccountStore,
  accountId: string,
  amount: number
): Promise<{ ok: boolean; remainingBalance: number }> {
  const currentBalance = await store.getBalance(accountId);
  if (amount <= 0 || currentBalance < amount) {
    return { ok: false, remainingBalance: currentBalance };
  }

  // Concurrent requests can both pass the balance check before setBalance executes.
  await new Promise((resolve) => setTimeout(resolve, 10));
  const nextBalance = currentBalance - amount;
  await store.setBalance(accountId, nextBalance);

  return { ok: true, remainingBalance: nextBalance };
}
