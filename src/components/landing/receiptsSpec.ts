import { format } from "date-fns";
import ledger from "./receipts.json";

export type ReceiptItem = {
  name: string;
  qty: number;
  unitPrice: number;
};

export type ReceiptKitchen = {
  name: string;
  slug: string;
  accountName: string;
  accountNumber: string;
  accountType: string;
};

export type Receipt = {
  number: string;
  orderRef: string;
  transactionId: string;
  status: "paid" | "pending";
  issuedAt: string;
  channel: string;
  buyer: { name: string };
  kitchen: ReceiptKitchen;
  items: ReceiptItem[];
  platformFee: number;
  payment: { method: string; settledAt: string; settlement: string };
  note: string;
};

export const RECEIPTS = ledger.receipts as Receipt[];

export const VERIFY_UNDER_MAINTENANCE = import.meta.env.VITE_VERIFY_MAINTENANCE !== "false";

export const VERIFY_BASE_URL = "https://plokitch.app/verify";

export function verifyUrl(receiptNumber: string): string {
  return `${VERIFY_BASE_URL}/${receiptNumber}`;
}

export function receiptSubtotal(receipt: Receipt): number {
  return receipt.items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
}

export function receiptTotal(receipt: Receipt): number {
  return receiptSubtotal(receipt) + receipt.platformFee;
}

export function receiptItemCount(receipt: Receipt): number {
  return receipt.items.reduce((sum, item) => sum + item.qty, 0);
}

export function formatNaira(value: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatReceiptDate(iso: string): string {
  return format(new Date(iso), "d MMMM yyyy");
}

export function formatReceiptTime(iso: string): string {
  return `${format(new Date(iso), "h:mm a")} WAT`;
}

export function findReceipt(receiptNumber?: string): Receipt | undefined {
  if (!receiptNumber) return undefined;
  const target = decodeURIComponent(receiptNumber).trim().toLowerCase();
  return RECEIPTS.find((receipt) => receipt.number.toLowerCase() === target);
}
