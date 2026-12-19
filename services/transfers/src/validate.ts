export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type TransferInput = {
  key: string;
  fromAccountId: string;
  toAccountId: string;
  amount: number;
};
export type Validation = { ok: true; value: TransferInput } | { ok: false; error: string };

export function validateTransferRequest(keyHeader: unknown, body: unknown): Validation {
  if (typeof keyHeader !== 'string' || !UUID.test(keyHeader)) {
    return { ok: false, error: 'Idempotency-Key header (UUID) is required' };
  }
  const { fromAccountId, toAccountId, amountMinor } = (body ?? {}) as {
    fromAccountId?: unknown;
    toAccountId?: unknown;
    amountMinor?: unknown;
  };
  if (
    typeof fromAccountId !== 'string' || !UUID.test(fromAccountId) ||
    typeof toAccountId !== 'string' || !UUID.test(toAccountId)
  ) {
    return { ok: false, error: 'fromAccountId and toAccountId must be UUIDs' };
  }
  if (fromAccountId === toAccountId) {
    return { ok: false, error: 'cannot transfer to the same account' };
  }
  if (!Number.isSafeInteger(amountMinor) || (amountMinor as number) <= 0) {
    return { ok: false, error: 'amountMinor must be a positive integer (cents)' };
  }
  return {
    ok: true,
    value: { key: keyHeader, fromAccountId, toAccountId, amount: amountMinor as number },
  };
}

// A repeated Idempotency-Key is only a repeat if it carries the same request.
export function isSameRequest(
  existing: { from_account_id: string; to_account_id: string; amount_minor: string | number },
  req: { fromAccountId: string; toAccountId: string; amount: number },
): boolean {
  return (
    existing.from_account_id === req.fromAccountId &&
    existing.to_account_id === req.toAccountId &&
    Number(existing.amount_minor) === req.amount
  );
}

export type ListFilter = { accountId?: string; limit: number };
export type ListValidation = { ok: true; value: ListFilter } | { ok: false; error: string };

export function validateListQuery(query: unknown): ListValidation {
  const { accountId, limit } = (query ?? {}) as { accountId?: unknown; limit?: unknown };
  if (accountId !== undefined && (typeof accountId !== 'string' || !UUID.test(accountId))) {
    return { ok: false, error: 'accountId must be a UUID' };
  }
  let n = 100;
  if (limit !== undefined) {
    n = typeof limit === 'string' && /^\d+$/.test(limit) ? Number(limit) : NaN;
    if (!Number.isInteger(n) || n < 1 || n > 200) {
      return { ok: false, error: 'limit must be an integer from 1 to 200' };
    }
  }
  return { ok: true, value: { accountId: accountId as string | undefined, limit: n } };
}
