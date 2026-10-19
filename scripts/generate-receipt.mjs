#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import QRCode from "qrcode";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const FONT_DIR = resolve(ROOT, "scripts/fonts");
const LEDGER = resolve(ROOT, "src/components/landing/receipts.json");
const OUT_DIR = resolve(ROOT, "receipts");
const TMP_DIR = "/tmp/opencode/plokitch-receipt";

const VERIFY_BASE_URL = "https://plokitch.app/verify";

const argId = process.argv.find((arg) => arg.startsWith("--id="));
const receiptId = argId ? argId.split("=")[1] : null;

const ledger = JSON.parse(readFileSync(LEDGER, "utf8"));
const receipt = receiptId
  ? ledger.receipts.find((entry) => entry.number.toLowerCase() === receiptId.toLowerCase())
  : ledger.receipts[0];

if (!receipt) {
  console.error(`No receipt found for "${receiptId}" in ${LEDGER}`);
  process.exit(1);
}

const BRAND = {
  ink: "#150702",
  clay: "#642714",
  gold: "#ff9b04",
  cream: "#fff6d9",
  muted: "#6b5a52",
  rule: "rgba(21, 7, 2, 0.14)",
  soft: "#faf6ef",
};

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2,
});

const money = (value) => naira.format(value).replace("₦", `<span class="cur">₦</span>`);

const subtotal = receipt.items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
const total = subtotal + receipt.platformFee;
const itemCount = receipt.items.reduce((sum, item) => sum + item.qty, 0);

const issuedDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Lagos",
}).format(new Date(receipt.issuedAt));

const issuedTime = `${new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Africa/Lagos",
}).format(new Date(receipt.issuedAt))} WAT`;

const settledDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Africa/Lagos",
}).format(new Date(receipt.payment.settledAt));

const settledTime = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Africa/Lagos",
}).format(new Date(receipt.payment.settledAt));

const amountInWords = (value) => {
  const ones = [
    "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
    "seventeen", "eighteen", "nineteen",
  ];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const chunk = (n) => {
    if (n < 20) return ones[n];
    if (n < 100) return `${tens[Math.floor(n / 10)]}${n % 10 ? `-${ones[n % 10]}` : ""}`;
    const rest = n % 100;
    return `${ones[Math.floor(n / 100)]} hundred${rest ? ` and ${chunk(rest)}` : ""}`;
  };
  const parts = [];
  const thousands = Math.floor(value / 1000);
  const remainder = value % 1000;
  if (thousands) parts.push(`${chunk(thousands)} thousand`);
  if (remainder) parts.push(chunk(remainder));
  return parts.join(" ");
};

const base64 = (file) => readFileSync(file).toString("base64");
const logo = readFileSync(resolve(ROOT, "public/brand/plokitch-logo.svg"), "utf8")
  .replace(/<\?xml[^>]*\?>/, "")
  .replace(/<!--[\s\S]*?-->/g, "")
  .trim();

const interLatin = base64(resolve(FONT_DIR, "Inter-latin.woff2"));
const interLatinExt = base64(resolve(FONT_DIR, "Inter-latin-ext.woff2"));
const lilita = base64(resolve(FONT_DIR, "LilitaOne-Regular.ttf"));

const verifyUrl = `${VERIFY_BASE_URL}/${receipt.number}`;
const qrSvg = await QRCode.toString(verifyUrl, {
  type: "svg",
  margin: 0,
  errorCorrectionLevel: "M",
  color: { dark: BRAND.ink, light: "#ffffff" },
});

const rows = receipt.items
  .map(
    (item, index) => `
          <div class="row">
            <div class="cell-index">${String(index + 1).padStart(2, "0")}</div>
            <div class="cell-item">
              <span class="item-name">${item.name}</span>
            </div>
            <div class="cell-qty">${item.qty}</div>
            <div class="cell-unit">${money(item.unitPrice)}</div>
            <div class="cell-amount">${money(item.qty * item.unitPrice)}</div>
          </div>`,
  )
  .join("");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Plokitch Receipt ${receipt.number}</title>
<style>
  @font-face {
    font-family: "Inter";
    font-style: normal;
    font-weight: 100 900;
    src: url(data:font/woff2;base64,${interLatin}) format("woff2");
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
  @font-face {
    font-family: "Inter";
    font-style: normal;
    font-weight: 100 900;
    src: url(data:font/woff2;base64,${interLatinExt}) format("woff2");
    unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
  }
  @font-face {
    font-family: "Lilita One";
    font-style: normal;
    font-weight: 400;
    src: url(data:font/ttf;base64,${lilita}) format("truetype");
  }

  @page { size: A4; margin: 0; }

  * { box-sizing: border-box; }

  html, body { margin: 0; padding: 0; }

  body {
    width: 210mm;
    min-height: 297mm;
    background: #ffffff;
    color: ${BRAND.ink};
    font-family: "Inter", "Liberation Sans", sans-serif;
    font-size: 9.5pt;
    line-height: 1.5;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .sheet {
    min-height: 297mm;
    display: flex;
    flex-direction: column;
    position: relative;
  }

  .band { height: 6mm; background: ${BRAND.ink}; flex: none; }
  .band-line { height: 1.2mm; background: ${BRAND.gold}; flex: none; }

  .body {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 10mm 16mm 8mm;
  }

  .head { display: flex; justify-content: space-between; align-items: flex-start; }
  .logo svg { width: 48mm; height: auto; display: block; }
  .tagline {
    margin-top: 3mm;
    font-size: 7.5pt;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${BRAND.muted};
  }

  .doc { text-align: right; }
  .doc-title {
    font-family: "Lilita One", "Inter", sans-serif;
    font-size: 20pt;
    line-height: 1;
    letter-spacing: 0.02em;
    color: ${BRAND.ink};
  }
  .doc-number {
    margin-top: 2mm;
    font-size: 9pt;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: ${BRAND.clay};
  }
  .doc-chip {
    display: inline-block;
    margin-top: 2.5mm;
    padding: 1mm 3mm;
    border: 0.5pt solid ${BRAND.gold};
    border-radius: 999px;
    font-size: 7pt;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${BRAND.clay};
    background: ${BRAND.cream};
  }

  .meta {
    display: grid;
    grid-template-columns: 1.15fr 1fr 1fr;
    gap: 7mm;
    margin-top: 9mm;
    padding-top: 5mm;
    border-top: 0.6pt solid ${BRAND.rule};
  }

  .label {
    font-size: 7pt;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${BRAND.muted};
    margin-bottom: 2mm;
  }

  .strong { font-weight: 600; color: ${BRAND.ink}; font-size: 10pt; }
  .line { color: ${BRAND.ink}; }
  .line + .line { margin-top: 0.6mm; }

  .kv { display: flex; justify-content: space-between; gap: 3mm; }
  .kv + .kv { margin-top: 1.2mm; }
  .kv-key { color: ${BRAND.muted}; }
  .kv-val { font-weight: 600; text-align: right; }

  .items { margin-top: 8mm; }

  .table-head {
    display: grid;
    grid-template-columns: 9mm 1fr 14mm 26mm 30mm;
    gap: 4mm;
    padding: 0 3mm 2.5mm;
    border-bottom: 0.8pt solid ${BRAND.ink};
    font-size: 7pt;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${BRAND.muted};
  }
  .table-head .right, .cell-amount, .cell-unit, .cell-qty { text-align: right; }

  .row {
    display: grid;
    grid-template-columns: 9mm 1fr 14mm 26mm 30mm;
    gap: 4mm;
    align-items: flex-start;
    padding: 5mm 3mm;
    border-bottom: 0.5pt solid ${BRAND.rule};
    break-inside: avoid;
  }
  .rows .row:nth-child(odd) { background: ${BRAND.soft}; }

  .cell-index { color: ${BRAND.muted}; font-size: 8pt; font-variant-numeric: tabular-nums; }
  .item-name { display: block; font-weight: 600; font-size: 10pt; }
  .cell-qty, .cell-unit { font-variant-numeric: tabular-nums; }
  .cell-amount { font-weight: 600; font-variant-numeric: tabular-nums; }

  .cur { font-family: "Inter", "Liberation Sans", sans-serif; font-weight: 800; padding-right: 0.02em; }

  .summary {
    margin-top: 7mm;
    display: grid;
    grid-template-columns: 1fr 74mm;
    gap: 8mm;
    align-items: start;
  }

  .words .label { margin-bottom: 1.5mm; }
  .words-value { font-size: 9pt; font-style: italic; color: ${BRAND.clay}; max-width: 62mm; }

  .stamp {
    display: inline-block;
    margin-top: 6mm;
    transform: rotate(-6deg);
    border: 0.9pt solid ${BRAND.clay};
    border-radius: 2mm;
    padding: 2mm 5mm;
    text-align: center;
    color: ${BRAND.clay};
    opacity: 0.9;
  }
  .stamp-main {
    font-family: "Lilita One", "Inter", sans-serif;
    font-size: 15pt;
    letter-spacing: 0.14em;
    line-height: 1;
  }
  .stamp-sub {
    margin-top: 1mm;
    font-size: 6.5pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .totals { border: 0.6pt solid ${BRAND.rule}; border-radius: 3mm; overflow: hidden; }
  .totals-row {
    display: flex;
    justify-content: space-between;
    padding: 2.6mm 4mm;
    font-variant-numeric: tabular-nums;
  }
  .totals-row + .totals-row { border-top: 0.5pt solid ${BRAND.rule}; }
  .totals-row span:first-child { color: ${BRAND.muted}; }
  .totals-row span:last-child { font-weight: 600; }
  .totals-grand {
    background: ${BRAND.ink};
    color: ${BRAND.cream};
    padding: 3.6mm 4mm;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .totals-grand span:first-child { color: rgba(255, 246, 217, 0.7); font-size: 7pt; letter-spacing: 0.16em; text-transform: uppercase; }
  .totals-grand span:last-child {
    font-family: "Lilita One", "Inter", sans-serif;
    font-size: 16pt;
    color: ${BRAND.gold};
    letter-spacing: 0.01em;
  }
  .totals-grand .cur { font-size: 0.86em; font-weight: 700; letter-spacing: 0.02em; }

  .payment {
    margin-top: 9mm;
    display: grid;
    grid-template-columns: 1fr 30mm;
    gap: 8mm;
    align-items: center;
    padding: 7mm 6mm;
    background: ${BRAND.cream};
    border-radius: 3mm;
  }
  .pay-fields {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4mm 6mm;
  }
  .pay-fields .label { margin-bottom: 1.2mm; }
  .pay-value { font-weight: 600; font-size: 9pt; }

  .qr { text-align: center; }
  .qr svg { width: 24mm; height: 24mm; display: block; margin: 0 auto; }
  .qr-caption {
    margin-top: 1.5mm;
    font-size: 6pt;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${BRAND.muted};
  }

  .notes {
    display: grid;
    grid-template-columns: 1.55fr 1fr;
    gap: 10mm;
    margin-top: 9mm;
    padding-top: 5mm;
    border-top: 0.6pt solid ${BRAND.rule};
  }
  .notes p { margin: 0; font-size: 8.5pt; color: ${BRAND.muted}; line-height: 1.55; }
  .sig-line {
    margin-top: 11mm;
    border-top: 0.6pt solid ${BRAND.ink};
    padding-top: 1.5mm;
    font-size: 8pt;
    font-weight: 600;
  }

  .foot {
    margin-top: auto;
    padding-top: 4mm;
  }
  .foot-rule {
    height: 0.6pt;
    background: ${BRAND.rule};
    margin-bottom: 4mm;
  }
  .foot-top { display: flex; justify-content: space-between; gap: 10mm; }
  .thanks {
    font-family: "Lilita One", "Inter", sans-serif;
    font-size: 13pt;
    color: ${BRAND.ink};
  }
  .thanks-sub { margin-top: 1.5mm; color: ${BRAND.muted}; font-size: 8pt; max-width: 92mm; }
  .support { text-align: right; font-size: 8pt; }
  .support .strong { font-size: 8.5pt; }
  .notice {
    margin-top: 4mm;
    padding-top: 2.5mm;
    border-top: 0.5pt dashed ${BRAND.rule};
    display: flex;
    justify-content: space-between;
    gap: 6mm;
    font-size: 6.8pt;
    color: ${BRAND.muted};
    letter-spacing: 0.02em;
  }
  .notice strong { letter-spacing: 0.12em; text-transform: uppercase; color: ${BRAND.clay}; }
</style>
</head>
<body>
  <div class="sheet">
    <div class="band"></div>
    <div class="band-line"></div>

    <div class="body">
      <div class="head">
        <div>
          <div class="logo">${logo}</div>
          <div class="tagline">Exploring Kitchens · Gombe State, Nigeria</div>
        </div>
        <div class="doc">
          <div class="doc-title">Receipt</div>
          <div class="doc-number">${receipt.number}</div>
          <div class="doc-chip">Payment confirmed</div>
        </div>
      </div>

      <div class="meta">
        <div>
          <div class="label">Issued by</div>
          <div class="strong">Plokitch</div>
          <div class="line">Food discovery &amp; ordering concierge</div>
          <div class="line">support@plokitch.app</div>
          <div class="line">+234 913 865 2813</div>
        </div>
        <div>
          <div class="label">Billed to</div>
          <div class="strong">${receipt.buyer.name}</div>
          <div class="line">${receipt.channel}</div>
          <div class="line">Gombe State, Nigeria</div>
        </div>
        <div>
          <div class="label">Order details</div>
          <div class="kv"><span class="kv-key">Order ref</span><span class="kv-val">${receipt.orderRef}</span></div>
          <div class="kv"><span class="kv-key">Date</span><span class="kv-val">${issuedDate}</span></div>
          <div class="kv"><span class="kv-key">Time</span><span class="kv-val">${issuedTime}</span></div>
          <div class="kv"><span class="kv-key">Kitchen</span><span class="kv-val">${receipt.kitchen.name}</span></div>
        </div>
      </div>

      <div class="items">
        <div class="table-head">
          <div>#</div>
          <div>Item</div>
          <div class="right">Qty</div>
          <div class="right">Unit price</div>
          <div class="right">Amount</div>
        </div>
        <div class="rows">${rows}
        </div>
      </div>

      <div class="summary">
        <div class="words">
          <div class="label">Amount in words</div>
          <div class="words-value">${amountInWords(total)} naira only.</div>
          <div class="stamp">
            <div class="stamp-main">PAID</div>
            <div class="stamp-sub">${money(total)}</div>
          </div>
        </div>
        <div class="totals">
          <div class="totals-row"><span>Subtotal (${itemCount} items)</span><span>${money(subtotal)}</span></div>
          <div class="totals-row"><span>Platform fee</span><span>${money(receipt.platformFee)}</span></div>
          <div class="totals-grand"><span>Total paid</span><span>${money(total)}</span></div>
        </div>
      </div>

      <div class="payment">
        <div class="pay-fields">
          <div>
            <div class="label">Payment method</div>
            <div class="pay-value">${receipt.payment.method}</div>
          </div>
          <div>
            <div class="label">Order reference</div>
            <div class="pay-value">${receipt.orderRef}</div>
          </div>
          <div>
            <div class="label">Settled</div>
            <div class="pay-value">${settledDate}, ${settledTime}</div>
          </div>
          <div>
            <div class="label">Kitchen account</div>
            <div class="pay-value">${receipt.kitchen.accountName}</div>
          </div>
          <div>
            <div class="label">Account number</div>
            <div class="pay-value">${receipt.kitchen.accountNumber}</div>
          </div>
          <div>
            <div class="label">Settlement</div>
            <div class="pay-value">Paid to kitchen</div>
          </div>
        </div>
        <div class="qr">
          ${qrSvg}
          <div class="qr-caption">Scan to verify</div>
        </div>
      </div>

      <div class="notes">
        <div>
          <div class="label">Order note</div>
          <p>${receipt.note}</p>
        </div>
        <div>
          <div class="label">Authorised by</div>
          <div class="sig-line">Plokitch · Digital receipt</div>
        </div>
      </div>

      <div class="foot">
        <div class="foot-rule"></div>        <div class="foot-top">
          <div>
            <div class="thanks">Thank you for exploring kitchens with Plokitch.</div>
            <div class="thanks-sub">
              This receipt is issued by Plokitch for the order above and is settled with
              ${receipt.kitchen.name}. Keep it for your records.
            </div>
          </div>
          <div class="support">
            <div class="label">Questions</div>
            <div class="strong">support@plokitch.app</div>
            <div class="line">+234 913 865 2813</div>
            <div class="line">Mon – Fri, 9:00 AM – 5:00 PM WAT</div>
          </div>
        </div>
        <div class="notice">
          <strong>Verify</strong>
          <span>${verifyUrl}</span>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`;

mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(TMP_DIR, { recursive: true });

const htmlPath = resolve(TMP_DIR, `${receipt.number.toLowerCase()}.html`);
const pdfPath = resolve(OUT_DIR, `${receipt.number.toLowerCase()}.pdf`);

writeFileSync(htmlPath, html, "utf8");

const chrome = ["google-chrome", "chromium", "chromium-browser", "google-chrome-stable"].find((bin) => {
  try {
    execFileSync("which", [bin], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
});

if (!chrome) {
  console.error("No Chrome/Chromium binary found. Install one or open the HTML manually:");
  console.error(htmlPath);
  process.exit(1);
}

execFileSync(
  chrome,
  [
    "--headless",
    "--disable-gpu",
    "--no-sandbox",
    "--no-pdf-header-footer",
    "--virtual-time-budget=4000",
    `--print-to-pdf=${pdfPath}`,
    `file://${htmlPath}`,
  ],
  { stdio: "inherit" },
);

if (!existsSync(pdfPath)) {
  console.error("PDF was not produced.");
  process.exit(1);
}

console.log(`Receipt PDF: ${pdfPath}`);
console.log(`Receipt: ${receipt.number} · order ${receipt.orderRef} · ${receipt.kitchen.name}`);
console.log(`Total: ${naira.format(total)} (${amountInWords(total)} naira)`);
console.log(`Verify: ${verifyUrl}`);
console.log(`HTML preview: ${htmlPath}`);
