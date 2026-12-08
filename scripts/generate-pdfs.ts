import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import { ALL_PRODUCT_MODELS } from "../src/content/catalogue.ts";
import { BUSINESS_INFO } from "../src/content/business.ts";
import type { ProductModel } from "../src/types/catalogue.ts";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "pdfs");

// Brand Colors (Red, Black, White, Neutral)
const RED = "#E23744";
const DARK = "#1F1F1F";
const MUTED = "#555555";
const LIGHT_BG = "#F8F9FA";
const BORDER = "#E2E4E8";
const SOFT_RED = "#FDF2F3";

// SK Vector Logo Path (normalized from BrandLogo.tsx viewBox 0 0 1000 460)
const SK_LOGO_PATH =
  "M 939.2,429.9 L 841.8,430.0 L 836.8,428.7 L 787.1,389.7 L 486.6,166.9 L 452.3,143.0 L 415.3,123.4 L 383.5,111.2 L 346.7,103.7 L 289.6,100.2 L 207.6,100.4 L 191.2,103.5 L 179.2,109.7 L 173.8,114.8 L 167.3,124.1 L 162.4,144.5 L 162.7,156.9 L 165.5,169.4 L 174.3,183.8 L 187.7,192.8 L 207.1,197.3 L 418.8,198.2 L 443.2,202.8 L 471.5,214.6 L 487.9,226.5 L 499.0,239.5 L 506.6,251.9 L 514.7,273.9 L 518.0,294.1 L 518.5,324.5 L 514.5,348.8 L 507.1,369.2 L 492.8,391.1 L 475.0,407.5 L 451.6,420.1 L 423.3,427.9 L 400.4,429.8 L 125.5,429.3 L 60.4,364.2 L 59.2,361.7 L 60.9,360.0 L 403.4,359.5 L 418.8,356.5 L 428.8,352.2 L 442.6,339.9 L 447.1,332.7 L 451.1,322.1 L 452.3,301.6 L 450.7,290.2 L 442.5,274.3 L 433.7,266.3 L 416.3,258.3 L 395.0,256.4 L 202.1,256.0 L 177.7,252.8 L 144.4,240.5 L 127.0,228.5 L 115.3,216.6 L 103.0,198.2 L 94.9,180.3 L 90.3,158.9 L 89.9,132.1 L 92.0,116.2 L 98.7,94.4 L 111.1,73.4 L 128.0,56.4 L 141.0,47.8 L 156.6,40.1 L 182.7,32.4 L 207.1,30.4 L 316.9,30.0 L 346.2,31.3 L 375.6,35.0 L 419.8,47.9 L 439.2,56.2 L 466.7,71.5 L 497.3,91.5 L 616.1,181.3 L 618.6,181.9 L 827.4,31.5 L 835.3,30.2 L 931.3,30.4 L 932.6,31.7 L 932.0,33.7 L 921.3,42.0 L 679.3,222.1 L 677.4,225.0 L 678.8,228.0 L 684.2,232.5 L 939.2,425.4 L 940.8,428.3 L 939.2,429.9 Z";

function drawHeader(doc: PDFKit.PDFDocument, model: ProductModel) {
  // Top Red Accent Bar
  doc.rect(0, 0, 841.89, 6).fill(RED);

  // SK Logo Badge
  doc.roundedRect(36, 18, 34, 24, 5).fill(DARK);
  doc.save();
  doc.translate(40, 22).scale(0.026);
  doc.path(SK_LOGO_PATH).fill("#FFFFFF");
  doc.restore();

  // Brand Name
  doc.fillColor(DARK).font("Helvetica-Bold").fontSize(14).text("SkyTech ", 78, 22, { continued: true });
  doc.fillColor(RED).text("Aluminium");
  doc.fillColor(MUTED).font("Helvetica").fontSize(8).text(BUSINESS_INFO.tagline, 78, 37);

  // Right Model Pill
  const badgeText = `${model.categoryName.toUpperCase()}  |  ${model.modelCode}`;
  doc.roundedRect(575, 20, 230, 22, 11).fill(SOFT_RED);
  doc
    .fillColor(RED)
    .font("Helvetica-Bold")
    .fontSize(8.5)
    .text(badgeText, 575, 27, { width: 230, align: "center" });

  // Divider
  doc.moveTo(36, 52).lineTo(805.89, 52).strokeColor(BORDER).lineWidth(1).stroke();
}

function drawFooter(doc: PDFKit.PDFDocument, model: ProductModel, pageNum: number, totalPages: number) {
  const y = 556;
  doc.moveTo(36, y).lineTo(805.89, y).strokeColor(BORDER).lineWidth(0.8).stroke();

  const statusText =
    model.verificationStatus === "reference-verified"
      ? "Reference D-Series Specifications (Confirm site tolerances with SkyTech technical team)"
      : "Preliminary Product Brochure – Technical Specifications Subject to Confirmation";

  doc.fillColor(MUTED).font("Helvetica").fontSize(7.5).text(statusText, 36, y + 8, { width: 420 });
  doc
    .fillColor(DARK)
    .font("Helvetica-Bold")
    .fontSize(7.5)
    .text(
      `Tel: +91 ${BUSINESS_INFO.businessPhone} / ${BUSINESS_INFO.mobile}  |  ${BUSINESS_INFO.email}`,
      450,
      y + 8,
      { width: 280, align: "right" }
    );
  doc
    .fillColor(RED)
    .font("Helvetica-Bold")
    .fontSize(8)
    .text(`Page ${pageNum} of ${totalPages}`, 740, y + 8, { width: 65, align: "right" });
}

function drawVectorIllustration(
  doc: PDFKit.PDFDocument,
  model: ProductModel,
  x: number,
  y: number,
  w: number,
  h: number,
  mode: "overview" | "technical"
) {
  doc.roundedRect(x, y, w, h, 8).fillAndStroke(LIGHT_BG, BORDER);

  const cx = x + w / 2;
  const cy = y + h / 2;
  const kind = model.animationKind;

  if (mode === "technical" && kind === "sliding") {
    // Profile Cross-Section + Front Elevation Schematic
    const tracks = model.trackType?.includes("4") ? 4 : model.trackType?.includes("3") ? 3 : 2;
    const baseW = 190;
    const baseX = cx - baseW / 2;
    const baseY = cy + 35;

    // Track base section
    doc.rect(baseX, baseY, baseW, 24).fillAndStroke("#22262C", "#111827");
    for (let i = 0; i < tracks; i++) {
      const tx = baseX + 18 + i * ((baseW - 36) / tracks);
      doc.rect(tx, baseY - 68, 16, 68).fillAndStroke("#334155", "#1E293B");
      doc.rect(tx + 5, baseY - 96, 6, 30).fillAndStroke("#BAE6FD", "#0284C7");
    }
    doc
      .fillColor(DARK)
      .font("Helvetica-Bold")
      .fontSize(8.5)
      .text(`${tracks}-Track Profile Cross-Section (${model.modelCode})`, x + 12, y + 14, {
        width: w - 24,
        align: "center",
      });
  } else if (kind === "ventilator-louver-fan" || kind === "ventilator-sash-fan") {
    const fw = 120;
    const fh = 185;
    const fx = cx - fw / 2;
    const fy = cy - fh / 2 - 6;
    doc.rect(fx, fy, fw, fh).fillAndStroke("#94A3B8", "#475569");
    doc.rect(fx + 8, fy + 8, fw - 16, 72).fillAndStroke("#E2E8F0", "#64748B");
    if (model.modelCode !== "V7" && model.modelCode !== "V8") {
      doc.circle(cx, fy + 44, 22).fillAndStroke("#1E293B", "#475569");
      doc.circle(cx, fy + 44, 6).fill("#CBD5E1");
    }
    doc.rect(fx + 8, fy + 88, fw - 16, 88).fillAndStroke("#F8FAFC", "#64748B");
    if (kind === "ventilator-louver-fan") {
      for (let ly = fy + 96; ly < fy + 170; ly += 14) {
        doc.rect(fx + 12, ly, fw - 24, 6).fillAndStroke("#CBD5E1", "#64748B");
      }
    } else {
      doc.rect(fx + 14, fy + 94, fw - 28, 76).fillAndStroke("#DBEAFE", "#334155");
    }
  } else if (kind === "door") {
    const dw = 110;
    const dh = 190;
    const dx = cx - dw / 2;
    const dy = cy - dh / 2 - 6;
    doc.rect(dx, dy, dw, dh).fillAndStroke("#5D4A38", "#3B2E22");
    doc.rect(dx + 12, dy + 12, dw - 24, dh - 24).fillAndStroke("#BAE6FD", "#475569");
    doc.rect(dx + dw - 24, cy - 6, 12, 4).fill(RED);
  } else {
    // Architectural Window Frame Elevation
    const ww = 185;
    const wh = 140;
    const wx = cx - ww / 2;
    const wy = cy - wh / 2 - 8;
    doc.rect(wx, wy, ww, wh).fillAndStroke("#1F2937", "#111827");
    doc.rect(wx + 10, wy + 10, ww / 2 - 12, wh - 20).fillAndStroke("#BAE6FD", "#334155");
    doc.rect(wx + ww / 2 + 2, wy + 10, ww / 2 - 12, wh - 20).fillAndStroke("#BAE6FD", "#334155");
    doc.rect(wx + ww / 2 - 2, wy + 8, 4, wh - 16).fill(RED);
  }

  doc
    .fillColor(MUTED)
    .font("Helvetica-Oblique")
    .fontSize(7.5)
    .text("Illustrative architectural drawing — not suitable for fabrication", x + 10, y + h - 18, {
      width: w - 20,
      align: "center",
    });
}

function generateBrochure(model: ProductModel): Promise<string> {
  return new Promise((resolve, reject) => {
    const outPath = path.join(OUT_DIR, model.pdfFilename);
    const doc = new PDFDocument({
      size: "A4",
      layout: "landscape",
      margin: 0,
      info: {
        Title: `SkyTech Aluminium - ${model.seriesName} ${model.name}`,
        Author: "SkyTech Aluminium",
        Subject: `${model.categoryName} Technical Brochure (${model.modelCode})`,
      },
    });

    const stream = fs.createWriteStream(outPath);
    doc.pipe(stream);

    // ================= PAGE 1: PRODUCT OVERVIEW =================
    drawHeader(doc, model);

    // Left Column: Overview & Key Features
    doc.fillColor(RED).font("Helvetica-Bold").fontSize(10).text(model.seriesName.toUpperCase(), 36, 68);
    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(24).text(model.name, 36, 84, { width: 390 });
    doc
      .fillColor(MUTED)
      .font("Helvetica")
      .fontSize(10)
      .text(model.description, 36, 122, { width: 390, lineGap: 3 });

    // Key Features Box
    doc.roundedRect(36, 185, 390, 175, 8).fillAndStroke(LIGHT_BG, BORDER);
    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(10.5).text("KEY ARCHITECTURAL FEATURES", 50, 200);
    let fy = 220;
    for (const feat of model.features.slice(0, 5)) {
      doc.circle(54, fy + 4, 2.2).fill(RED);
      doc.fillColor(DARK).font("Helvetica").fontSize(9).text(feat, 64, fy, { width: 348 });
      fy += 24;
    }

    // Finishes Box
    doc.roundedRect(36, 374, 390, 165, 8).fillAndStroke("#FFFFFF", BORDER);
    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(10.5).text("AVAILABLE ARCHITECTURAL FINISHES", 50, 389);
    const finY = 410;
    model.availableFinishes.forEach((fin, idx) => {
      const colX = idx % 2 === 0 ? 50 : 235;
      const rowY = finY + Math.floor(idx / 2) * 20;
      doc.circle(colX + 3, rowY + 4, 2).fill(DARK);
      doc.fillColor(MUTED).font("Helvetica").fontSize(8.8).text(fin, colX + 12, rowY, { width: 170 });
    });

    // Right Column: Large Architectural Visual
    drawVectorIllustration(doc, model, 446, 68, 360, 471, "overview");

    drawFooter(doc, model, 1, 2);

    // ================= PAGE 2: TECHNICAL SPECIFICATIONS =================
    doc.addPage({ size: "A4", layout: "landscape", margin: 0 });
    drawHeader(doc, model);

    // Left Column: Technical Drawing
    drawVectorIllustration(doc, model, 36, 68, 320, 290, "technical");

    // Configurations & Applications Box (bottom-left)
    doc.roundedRect(36, 372, 320, 167, 8).fillAndStroke(LIGHT_BG, BORDER);
    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(10).text("CONFIGURATIONS & APPLICATIONS", 50, 386);
    doc
      .fillColor(MUTED)
      .font("Helvetica-Bold")
      .fontSize(8.5)
      .text("Configurations:", 50, 406)
      .font("Helvetica")
      .text(model.availableConfigurations.join(" • "), 50, 419, { width: 292 });
    doc
      .fillColor(MUTED)
      .font("Helvetica-Bold")
      .fontSize(8.5)
      .text("Applications:", 50, 462)
      .font("Helvetica")
      .text(model.applications.join(" • "), 50, 475, { width: 292 });

    // Right Column: Technical Specification Table
    doc.roundedRect(374, 68, 432, 392, 8).fillAndStroke("#FFFFFF", BORDER);
    doc.rect(374, 68, 432, 30).fill(DARK);
    doc
      .fillColor("#FFFFFF")
      .font("Helvetica-Bold")
      .fontSize(10)
      .text(`TECHNICAL SPECIFICATIONS — ${model.modelCode}`, 390, 79);

    let ty = 104;
    const rowHeight = 25;
    for (const [idx, spec] of model.technicalSpecs.slice(0, 13).entries()) {
      if (idx % 2 === 0) {
        doc.rect(375, ty - 3, 430, rowHeight).fill(LIGHT_BG);
      }
      doc.fillColor(DARK).font("Helvetica-Bold").fontSize(8.5).text(spec.label, 388, ty + 3, { width: 155 });
      doc.fillColor(MUTED).font("Helvetica").fontSize(8.5).text(spec.value, 550, ty + 3, { width: 244 });
      ty += rowHeight;
    }

    // Contact & Enquiry Card (bottom-right)
    doc.roundedRect(374, 472, 432, 67, 8).fillAndStroke(SOFT_RED, RED);
    doc.fillColor(RED).font("Helvetica-Bold").fontSize(9.5).text("PROJECT ENQUIRY & SITE MEASUREMENTS", 390, 483);
    doc
      .fillColor(DARK)
      .font("Helvetica")
      .fontSize(8.5)
      .text(BUSINESS_INFO.address.full, 390, 499, { width: 400 });
    doc
      .font("Helvetica-Bold")
      .text(
        `Office: +91 ${BUSINESS_INFO.businessPhone}  |  Direct / WhatsApp: +91 ${BUSINESS_INFO.mobile}  |  ${BUSINESS_INFO.email}`,
        390,
        516,
        { width: 400 }
      );

    drawFooter(doc, model, 2, 2);

    doc.end();
    stream.on("finish", () => resolve(outPath));
    stream.on("error", reject);
  });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const seenFilenames = new Set<string>();

  for (const model of ALL_PRODUCT_MODELS) {
    if (seenFilenames.has(model.pdfFilename)) {
      throw new Error(`Duplicate PDF filename detected: ${model.pdfFilename}`);
    }
    seenFilenames.add(model.pdfFilename);
    await generateBrochure(model);
  }

  // Validate all generated PDFs
  let nonzeroCount = 0;
  for (const filename of seenFilenames) {
    const stat = fs.statSync(path.join(OUT_DIR, filename));
    if (stat.size <= 0) {
      throw new Error(`Empty PDF file: ${filename}`);
    }
    nonzeroCount++;
  }

  console.log(`Generated and verified ${nonzeroCount} unique A4 landscape technical PDFs in public/pdfs/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
