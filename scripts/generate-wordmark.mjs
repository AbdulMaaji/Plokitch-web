import opentype from "opentype.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fontPath = path.join(__dirname, "fonts/LilitaOne-Regular.ttf");
const font = opentype.parse(fs.readFileSync(fontPath).buffer);

const FONT_SIZE = 22;
const BASELINE_Y = FONT_SIZE; // SVG y-down: place baseline at font-size so paths read upright
const BROWN = "#642714";
const ORANGE = "#ff9b04";
const STROKE = 5; // thick bracket strokes to match navbar weight

// Layout derived from Lilita One "< Plokitch >" at 22px (matches .pk-nav-logo)
const fullBBox = font.getPath("< Plokitch >", 0, BASELINE_Y, FONT_SIZE).getBoundingBox();
const ltBBox = font.getPath("<", 0, BASELINE_Y, FONT_SIZE).getBoundingBox();
const beforeGtBBox = font.getPath("< Plokitch ", 0, BASELINE_Y, FONT_SIZE).getBoundingBox();
const gtBBox = font.getPath(">", beforeGtBBox.x2, BASELINE_Y, FONT_SIZE).getBoundingBox();

const brownPath = font.getPath(" Plo", 9.7, BASELINE_Y, FONT_SIZE);
const orangePath = font.getPath("kitch ", 44.022, BASELINE_Y, FONT_SIZE);

const leftPoints = [
  [ltBBox.x2, ltBBox.y1],
  [ltBBox.x1, (ltBBox.y1 + ltBBox.y2) / 2],
  [ltBBox.x2, ltBBox.y2],
];
const rightPoints = [
  [gtBBox.x1, gtBBox.y1],
  [gtBBox.x2, (gtBBox.y1 + gtBBox.y2) / 2],
  [gtBBox.x1, gtBBox.y2],
];

// Normalize to positive SVG viewBox (paths already y-down via BASELINE_Y)
const pad = 1;

const allX = [
  ...leftPoints.map((p) => p[0]),
  ...rightPoints.map((p) => p[0]),
  brownPath.getBoundingBox().x1,
  brownPath.getBoundingBox().x2,
  orangePath.getBoundingBox().x1,
  orangePath.getBoundingBox().x2,
];
const allY = [
  fullBBox.y1,
  fullBBox.y2,
  brownPath.getBoundingBox().y1,
  brownPath.getBoundingBox().y2,
  orangePath.getBoundingBox().y1,
  orangePath.getBoundingBox().y2,
];

const minX = Math.min(...allX) - pad;
const maxX = Math.max(...allX) + pad;
const minY = Math.min(...allY) - pad;
const maxY = Math.max(...allY) + pad;
const shiftX = -minX;
const shiftY = -minY;

function pathToD(pathObj) {
  return pathObj.commands
    .map((c) => {
      switch (c.type) {
        case "M":
          return `M ${(c.x + shiftX).toFixed(2)} ${(c.y + shiftY).toFixed(2)}`;
        case "L":
          return `L ${(c.x + shiftX).toFixed(2)} ${(c.y + shiftY).toFixed(2)}`;
        case "C":
          return `C ${(c.x1 + shiftX).toFixed(2)} ${(c.y1 + shiftY).toFixed(2)} ${(c.x2 + shiftX).toFixed(2)} ${(c.y2 + shiftY).toFixed(2)} ${(c.x + shiftX).toFixed(2)} ${(c.y + shiftY).toFixed(2)}`;
        case "Q":
          return `Q ${(c.x1 + shiftX).toFixed(2)} ${(c.y1 + shiftY).toFixed(2)} ${(c.x + shiftX).toFixed(2)} ${(c.y + shiftY).toFixed(2)}`;
        case "Z":
          return "Z";
        default:
          return "";
      }
    })
    .join(" ");
}

function bracketD(points) {
  const [p0, p1, p2] = points;
  const fmt = (x, y) => `${(x + shiftX).toFixed(2)} ${(y + shiftY).toFixed(2)}`;
  return `M ${fmt(p0[0], p0[1])} L ${fmt(p1[0], p1[1])} L ${fmt(p2[0], p2[1])}`;
}

const vbW = (maxX - minX).toFixed(1);
const vbH = (maxY - minY).toFixed(1);

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} ${vbH}" fill="none" role="img" aria-label="Plokitch">
  <!-- Lilita One 22px — matches .pk-nav-logo; colors from product cards -->
  <path d="${bracketD(leftPoints)}" stroke="${BROWN}" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${bracketD(rightPoints)}" stroke="${ORANGE}" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${pathToD(brownPath)}" fill="${BROWN}"/>
  <path d="${pathToD(orangePath)}" fill="${ORANGE}"/>
</svg>
`;

const outPath = path.join(__dirname, "../public/plokitch-wordmark.svg");
fs.writeFileSync(outPath, svg);

console.log("Written:", outPath);
console.log("viewBox:", `${vbW} x ${vbH}`);
console.log("font-size:", FONT_SIZE, "stroke:", STROKE);
