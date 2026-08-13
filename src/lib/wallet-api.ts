/**
 * Wallet / earnings API client (rider, chef, fleet). Bearer-authenticated.
 */

const API_URL = import.meta.env.VITE_API_URL || "https://plokitch-api-c9b4d209a399.herokuapp.com";

export interface WalletSummary {
  balance: number;
  totalEarned: number;
  thisWeek: number;
  currency: string;
}

export interface LedgerEntry {
  id: string;
  type: "credit" | "debit";
  category: string;
  amount: string;
  balanceAfter: string;
  orderId: string | null;
  payoutId: string | null;
  description: string | null;
  createdAt: string;
}

export interface TransferMethod {
  id: string;
  bankName: string;
  bankCode: string;
  accountNumber: string;
  accountName: string;
  isDefault: boolean;
  createdAt: string;
}

export interface PayoutRecord {
  id: string;
  amount: string;
  status: "pending" | "processing" | "paid" | "failed" | "cancelled";
  reference: string;
  destinationBankName: string | null;
  destinationAccountNumber: string | null;
  failureReason: string | null;
  processedAt: string | null;
  createdAt: string;
}

export interface Bank {
  name: string;
  code: string;
  currency: string;
}

async function walletFetch<T>(path: string, token: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}/api/wallet${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init?.headers ?? {}),
    },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json?.success === false) {
    throw new Error(json?.error || `Request failed (${res.status})`);
  }
  return json.data ?? json;
}

export const walletApi = {
  getSummary: (token: string) => walletFetch<WalletSummary>("/me", token),

  getTransactions: (token: string) => walletFetch<LedgerEntry[]>("/transactions", token),

  getBanks: (token: string) => walletFetch<Bank[]>("/banks", token),

  getTransferMethods: (token: string) => walletFetch<TransferMethod[]>("/transfer-methods", token),

  addTransferMethod: (
    token: string,
    body: { bankName: string; bankCode: string; accountNumber: string; accountName?: string }
  ) =>
    walletFetch<TransferMethod>("/transfer-methods", token, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  setDefaultTransferMethod: (token: string, id: string) =>
    walletFetch(`/transfer-methods/${id}/default`, token, { method: "POST" }),

  deleteTransferMethod: (token: string, id: string) =>
    walletFetch(`/transfer-methods/${id}`, token, { method: "DELETE" }),

  getPayouts: (token: string) => walletFetch<PayoutRecord[]>("/payouts", token),

  requestPayout: (token: string, amount: number, transferRecipientId?: string) =>
    walletFetch<PayoutRecord>("/payouts", token, {
      method: "POST",
      body: JSON.stringify({ amount, transferRecipientId }),
    }),
};
