import { Link, useParams } from "react-router-dom";
import { BadgeCheck, ShieldAlert, ArrowRight, Wrench } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import {
  findReceipt,
  formatNaira,
  formatReceiptDate,
  formatReceiptTime,
  receiptItemCount,
  receiptSubtotal,
  receiptTotal,
  VERIFY_UNDER_MAINTENANCE,
} from "@/components/landing/receiptsSpec";
import { CONTACT_INFO } from "@/components/landing/constants";

const card: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid var(--pk-divider)",
  borderRadius: 24,
  padding: "36px 32px",
  maxWidth: 760,
  margin: "0 auto",
};

const row: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  gap: 16,
  padding: "12px 0",
  borderBottom: "1px solid rgba(21, 7, 2, 0.08)",
};

const label: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "rgba(21, 7, 2, 0.55)",
  fontWeight: 600,
};

export default function VerifyReceipt() {
  const { receiptNumber } = useParams();
  const receipt = findReceipt(receiptNumber);

  if (VERIFY_UNDER_MAINTENANCE) {
    return (
      <LandingShell title="Verify a receipt">
        <PageHero title="Receipt verification" />

        <section className="pk-page-inner">
          <div className="pk-page-wrap">
            <Reveal>
              <div style={card}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                  <Wrench size={28} strokeWidth={2} color="var(--pk-brown)" />
                  <h2 style={{ fontSize: 26, margin: 0 }}>We&apos;ll be right back</h2>
                </div>
                <p className="pk-body" style={{ marginBottom: 8 }}>
                  Receipt verification is temporarily unavailable while we resolve a technical
                  issue on our end. We expect to have it back up shortly.
                </p>
                <p className="pk-body" style={{ color: "rgba(21, 7, 2, 0.6)" }}>
                  If you need a receipt confirmed in the meantime, send us the receipt number or
                  order reference and we will trace it for you.
                </p>
                <p className="pk-body" style={{ color: "rgba(21, 7, 2, 0.6)" }}>
                  {CONTACT_INFO.email} · {CONTACT_INFO.hours}
                </p>
                <Link to="/contact" className="pk-link inline-flex items-center gap-2 mt-4">
                  Contact support
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <Footer />
      </LandingShell>
    );
  }

  if (!receipt) {
    return (
      <LandingShell title="Verify a receipt">
        <PageHero
          title="Receipt verification"
          description="Check that a receipt was issued by Plokitch."
        />

        <section className="pk-page-inner">
          <div className="pk-page-wrap">
            <Reveal>
              <div style={card}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                  <ShieldAlert size={28} strokeWidth={2} color="var(--pk-brown)" />
                  <h2 style={{ fontSize: 26, margin: 0 }}>We couldn&apos;t verify this receipt</h2>
                </div>
                <p className="pk-body" style={{ marginBottom: 8 }}>
                  No receipt matches <strong>{receiptNumber}</strong> in our records. Check the
                  receipt number or contact support with the order reference and we will trace it
                  for you.
                </p>
                <p className="pk-body" style={{ color: "rgba(21, 7, 2, 0.6)" }}>
                  {CONTACT_INFO.email} · {CONTACT_INFO.hours}
                </p>
                <Link to="/contact" className="pk-link inline-flex items-center gap-2 mt-4">
                  Contact support
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <Footer />
      </LandingShell>
    );
  }

  const total = receiptTotal(receipt);
  const subtotal = receiptSubtotal(receipt);
  const itemCount = receiptItemCount(receipt);

  return (
    <LandingShell title={`Receipt ${receipt.number}`}>
      <PageHero
        title="Receipt verification"
        description="This receipt was issued by Plokitch and matches our records."
      />

      <section className="pk-page-inner">
        <div className="pk-page-wrap">
          <Reveal>
            <div style={card}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
                <div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "6px 14px",
                      borderRadius: 999,
                      background: "var(--pk-cream)",
                      border: "1px solid var(--pk-orange)",
                      color: "var(--pk-brown)",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                    }}
                  >
                    <BadgeCheck size={16} strokeWidth={2} />
                    Verified
                  </div>
                  <h2 style={{ fontSize: 32, margin: "16px 0 4px" }}>{receipt.number}</h2>
                  <p style={{ ...label, margin: 0 }}>Order {receipt.orderRef}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ ...label, margin: 0 }}>Total paid</p>
                  <p
                    style={{
                      fontFamily: "var(--pk-font-headline)",
                      fontSize: 34,
                      lineHeight: 1.2,
                      margin: "10px 0 0",
                      color: "var(--pk-brown)",
                    }}
                  >
                    {formatNaira(total)}
                  </p>
                </div>
              </div>

              <div style={{ margin: "28px 0 8px" }}>
                <div style={row}>
                  <span style={label}>Issued</span>
                  <span style={{ fontWeight: 600 }}>
                    {formatReceiptDate(receipt.issuedAt)} · {formatReceiptTime(receipt.issuedAt)}
                  </span>
                </div>
                <div style={row}>
                  <span style={label}>Kitchen</span>
                  <span style={{ fontWeight: 600 }}>{receipt.kitchen.name}</span>
                </div>
                <div style={row}>
                  <span style={label}>Buyer</span>
                  <span style={{ fontWeight: 600 }}>{receipt.buyer.name}</span>
                </div>
                <div style={row}>
                  <span style={label}>Payment</span>
                  <span style={{ fontWeight: 600 }}>
                    {receipt.payment.method} · {receipt.kitchen.accountNumber}
                  </span>
                </div>
                <div style={row}>
                  <span style={label}>Channel</span>
                  <span style={{ fontWeight: 600 }}>{receipt.channel}</span>
                </div>
                <div style={row}>
                  <span style={label}>Transaction ID</span>
                  <span style={{ fontWeight: 600 }}>{receipt.transactionId}</span>
                </div>
              </div>

              <div style={{ marginTop: 24 }}>
                <p style={{ ...label, marginBottom: 12 }}>Items</p>
                {receipt.items.map((item) => (
                  <div key={item.name} style={row}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: 14, color: "rgba(21, 7, 2, 0.55)" }}>
                        {item.qty} × {formatNaira(item.unitPrice)}
                      </div>
                    </div>
                    <div style={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                      {formatNaira(item.qty * item.unitPrice)}
                    </div>
                  </div>
                ))}
                <div style={row}>
                  <span style={{ color: "rgba(21, 7, 2, 0.6)" }}>Subtotal ({itemCount} items)</span>
                  <span style={{ fontWeight: 600 }}>{formatNaira(subtotal)}</span>
                </div>
                {receipt.platformFee > 0 && (
                  <div style={row}>
                    <span style={{ color: "rgba(21, 7, 2, 0.6)" }}>Platform fee</span>
                    <span style={{ fontWeight: 600 }}>{formatNaira(receipt.platformFee)}</span>
                  </div>
                )}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 16,
                    padding: "16px 20px",
                    borderRadius: 16,
                    background: "var(--pk-dark)",
                    color: "var(--pk-cream)",
                  }}
                >
                  <span style={{ ...label, color: "rgba(255, 246, 217, 0.7)", margin: 0 }}>
                    Total paid
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--pk-font-headline)",
                      fontSize: 26,
                      color: "var(--pk-orange)",
                    }}
                  >
                    {formatNaira(total)}
                  </span>
                </div>
              </div>

              <p style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(21, 7, 2, 0.55)", marginTop: 20 }}>
                {receipt.payment.settlement}. For questions about this order, contact{" "}
                {CONTACT_INFO.email} and quote {receipt.orderRef}.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
