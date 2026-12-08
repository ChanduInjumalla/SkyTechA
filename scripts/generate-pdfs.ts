import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import { ALL_PRODUCT_MODELS } from "../src/content/catalogue.ts";
import { BUSINESS_INFO } from "../src/content/business.ts";
import type { ProductModel } from "../src/types/catalogue.ts";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "pdfs");
const LOGO_PATH = path.join(ROOT, "public", "images", "logo", "skytech-logo-transparent.png");

// MNC Architectural Palette
const RED = "#C82333";
const OBSIDIAN = "#0E1014";
const DARK = "#111317";
const MUTED = "#434750";
const STONE_BG = "#F6F5F2";
const BORDER = "#E5E4DF";
const SOFT_RED = "#FDF2F3";

function drawHeader(doc: PDFKit.PDFDocument, model: ProductModel) {
  // Sleek Obsidian Brochure Header Band + Crimson Top Rule
  doc.rect(0, 0, 841.89, 58).fill(OBSIDIAN);
  doc.rect(0, 0, 841.89, 3.5).fill(RED);

  // Official SkyTech Aluminium Transparent Logo
  if (fs.existsSync(LOGO_PATH)) {
    doc.image(LOGO_PATH, 36, 10, { height: 38 });
  } else {
    doc.fillColor("#FFFFFF").font("Helvetica-Bold").fontSize(14).text("SkyTech Aluminium", 36, 22);
  }

  // Right Technical Document Tag
  const categoryLabel = (model.subcategoryName ?? model.categoryName).toUpperCase();
  doc
    .fillColor("#9CA3AF")
    .font("Helvetica")
    .fontSize(7.5)
    .text(`${categoryLabel}  •  ${model.seriesName.toUpperCase()}`, 460, 17, {
      width: 345,
      align: "right",
    });

  doc
    .fillColor("#FFFFFF")
    .font("Helvetica-Bold")
    .fontSize(11)
    .text(`MODEL: ${model.modelCode}`, 460, 29, {
      width: 345,
      align: "right",
    });
}

function drawFooter(doc: PDFKit.PDFDocument, model: ProductModel, pageNum: number, totalPages: number) {
  const y = 558;
  doc.moveTo(36, y).lineTo(805.89, y).strokeColor(BORDER).lineWidth(0.8).stroke();

  const statusText =
    model.verificationStatus === "reference-verified"
      ? "Reference D-Series Specifications — Confirm site tolerances with SkyTech technical team."
      : "Preliminary Product Brochure — Technical Specifications Subject to Confirmation.";

  doc.fillColor(MUTED).font("Helvetica").fontSize(7.5).text(statusText, 36, y + 9, { width: 410 });
  doc
    .fillColor(DARK)
    .font("Helvetica-Bold")
    .fontSize(7.5)
    .text(
      `+91 ${BUSINESS_INFO.businessPhone} / ${BUSINESS_INFO.mobile}  |  ${BUSINESS_INFO.email}`,
      450,
      y + 9,
      { width: 280, align: "right" }
    );
  doc
    .fillColor(RED)
    .font("Helvetica-Bold")
    .fontSize(8)
    .text(`Page ${pageNum} of ${totalPages}`, 740, y + 9, { width: 65, align: "right" });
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
  doc.roundedRect(x, y, w, h, 6).fillAndStroke(STONE_BG, BORDER);

  const cx = x + w / 2;
  const cy = y + h / 2;
  const kind = model.animationKind;

  if (mode === "technical" && kind === "sliding") {
    const tracks = model.trackType?.includes("4") ? 4 : model.trackType?.includes("3") ? 3 : 2;
    const baseW = 190;
    const baseX = cx - baseW / 2;
    const baseY = cy + 35;

    doc.rect(baseX, baseY, baseW, 24).fillAndStroke("#1E232B", "#111827");
    for (let i = 0; i < tracks; i++) {
      const tx = baseX + 18 + i * ((baseW - 36) / tracks);
      doc.rect(tx, baseY - 68, 16, 68).fillAndStroke("#334155", "#1E293B");
      doc.rect(tx + 5, baseY - 96, 6, 30).fillAndStroke("#BAE6FD", "#0284C7");
    }
    doc
      .fillColor(DARK)
      .font("Helvetica-Bold")
      .fontSize(8.5)
      .text(`${tracks}-Track Profile Cross-Section (${model.modelCode})`, x + 12, y + 16, {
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

    // ================= PAGE 1: ARCHITECTURAL OVERVIEW =================
    drawHeader(doc, model);

    // Left Column: Overview & Key Features
    doc.rect(36, 78, 22, 2.5).fill(RED);
    doc.fillColor(RED).font("Helvetica-Bold").fontSize(9.5).text(model.seriesName.toUpperCase(), 64, 75);
    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(24).text(model.name, 36, 94, { width: 390 });
    doc
      .fillColor(MUTED)
      .font("Helvetica")
      .fontSize(10)
      .text(model.description, 36, 130, { width: 390, lineGap: 3 });

    // Key Features Card
    doc.roundedRect(36, 192, 390, 172, 6).fillAndStroke(STONE_BG, BORDER);
    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(10).text("KEY ARCHITECTURAL FEATURES", 52, 207);
    let fy = 228;
    for (const feat of model.features.slice(0, 5)) {
      doc.circle(56, fy + 4, 2).fill(RED);
      doc.fillColor(DARK).font("Helvetica").fontSize(9).text(feat, 66, fy, { width: 344 });
      fy += 24;
    }

    // Finishes Card
    doc.roundedRect(36, 378, 390, 162, 6).fillAndStroke("#FFFFFF", BORDER);
    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(10).text("AVAILABLE ARCHITECTURAL FINISHES", 52, 393);
    const finY = 414;
    model.availableFinishes.forEach((fin, idx) => {
      const colX = idx % 2 === 0 ? 52 : 236;
      const rowY = finY + Math.floor(idx / 2) * 20;
      doc.circle(colX + 3, rowY + 4, 1.8).fill(DARK);
      doc.fillColor(MUTED).font("Helvetica").fontSize(8.8).text(fin, colX + 12, rowY, { width: 170 });
    });

    // Right Column: Large Architectural Visual
    drawVectorIllustration(doc, model, 446, 78, 360, 462, "overview");

    drawFooter(doc, model, 1, 2);

    // ================= PAGE 2: TECHNICAL SPECIFICATIONS =================
    doc.addPage({ size: "A4", layout: "landscape", margin: 0 });
    drawHeader(doc, model);

    // Left Column: Technical Drawing
    drawVectorIllustration(doc, model, 36, 78, 320, 286, "technical");

    // Configurations & Applications Card
    doc.roundedRect(36, 378, 320, 162, 6).fillAndStroke(STONE_BG, BORDER);
    doc.fillColor(DARK).font("Helvetica-Bold").fontSize(9.5).text("CONFIGURATIONS & APPLICATIONS", 52, 392);
    doc
      .fillColor(MUTED)
      .font("Helvetica-Bold")
      .fontSize(8.5)
      .text("Configurations:", 52, 412)
      .font("Helvetica")
      .text(model.availableConfigurations.join(" • "), 52, 425, { width: 288 });
    doc
      .fillColor(MUTED)
      .font("Helvetica-Bold")
      .fontSize(8.5)
      .text("Applications:", 52, 468)
      .font("Helvetica")
      .text(model.applications.join(" • "), 52, 481, { width: 288 });

    // Right Column: Technical Specification Table
    doc.roundedRect(374, 78, 432, 386, 6).fillAndStroke("#FFFFFF", BORDER);
    doc.rect(374, 78, 432, 30).fill(OBSIDIAN);
    doc
      .fillColor("#FFFFFF")
      .font("Helvetica-Bold")
      .fontSize(9.5)
      .text(`TECHNICAL SPECIFICATIONS — ${model.modelCode}`, 390, 89);

    let ty = 114;
    const rowHeight = 25;
    for (const [idx, spec] of model.technicalSpecs.slice(0, 13).entries()) {
      if (idx % 2 === 0) {
        doc.rect(375, ty - 3, 430, rowHeight).fill(STONE_BG);
      }
      doc.fillColor(DARK).font("Helvetica-Bold").fontSize(8.5).text(spec.label, 388, ty + 3, { width: 155 });
      doc.fillColor(MUTED).font("Helvetica").fontSize(8.5).text(spec.value, 550, ty + 3, { width: 244 });
      ty += rowHeight;
    }

    // Contact & Enquiry Card
    doc.roundedRect(374, 476, 432, 64, 6).fillAndStroke(SOFT_RED, RED);
    doc.fillColor(RED).font("Helvetica-Bold").fontSize(9).text("PROJECT ENQUIRY & SITE MEASUREMENTS", 390, 487);
    doc
      .fillColor(DARK)
      .font("Helvetica")
      .fontSize(8.2)
      .text(BUSINESS_INFO.address.full, 390, 502, { width: 400 });
    doc
      .font("Helvetica-Bold")
      .text(
        `Office: +91 ${BUSINESS_INFO.businessPhone}  |  Direct / WhatsApp: +91 ${BUSINESS_INFO.mobile}  |  ${BUSINESS_INFO.email}`,
        390,
        518,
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

  let nonzeroCount = 0;
  for (const filename of seenFilenames) {
    const stat = fs.statSync(path.join(OUT_DIR, filename));
    if (stat.size <= 0) {
      throw new Error(`Empty PDF file: ${filename}`);
    }
    nonzeroCount++;
  }

  console.log(`Regenerated and verified ${nonzeroCount} A4 landscape PDFs with official SkyTech Aluminium logo.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
