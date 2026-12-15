"""
Reusable Tesseract Czech OCR extractor for František Servít (1907) 2-up spread PDF.
Splits landscape 2-up PDF pages into left/right book pages at 300 DPI and runs
Tesseract with Czech traineddata (`tessdata/ces.traineddata`).

Usage:
  python scripts/ocr_servit.py --start 4 --end 9 --out ocr_work/raw_ocr_book1_p4_9.json
"""
import argparse
import json
import os
import subprocess
import sys
import pymupdf

TESSERACT = r"C:\Program Files\Tesseract-OCR\tesseract.exe"
TESSDATA = os.path.abspath("tessdata")
PDF_PATH = "sources/Eukleides_Servit_1907.pdf"


def main():
    parser = argparse.ArgumentParser(description="Split 2-up Servit 1907 PDF and run Czech Tesseract OCR.")
    parser.add_argument("--pdf", default=PDF_PATH, help="Path to Servit PDF")
    parser.add_argument("--start", type=int, default=4, help="First 1-based PDF page")
    parser.add_argument("--end", type=int, default=9, help="Last 1-based PDF page (inclusive)")
    parser.add_argument("--dpi", type=int, default=300, help="Render DPI (default 300)")
    parser.add_argument("--out-dir", default="ocr_work/pages", help="Directory for rendered PNGs")
    parser.add_argument("--out", default="ocr_work/raw_ocr_book1_p4_9.json", help="Output JSON path")
    args = parser.parse_args()

    if not os.path.exists(TESSERACT):
        print(f"ERROR: Tesseract not found at {TESSERACT}", file=sys.stderr)
        sys.exit(1)
    if not os.path.exists(os.path.join(TESSDATA, "ces.traineddata")):
        print(f"ERROR: Czech traineddata not found in {TESSDATA}", file=sys.stderr)
        sys.exit(1)

    os.makedirs(args.out_dir, exist_ok=True)
    os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)

    doc = pymupdf.open(args.pdf)
    results = []
    mat = pymupdf.Matrix(args.dpi / 72, args.dpi / 72)

    for pdf_idx in range(args.start - 1, min(args.end, len(doc))):
        page = doc[pdf_idx]
        rect = page.rect
        mid_x = rect.width / 2.0
        halves = [
            ("L", pymupdf.Rect(0, 0, mid_x, rect.height)),
            ("R", pymupdf.Rect(mid_x, 0, rect.width, rect.height)),
        ]
        for side, clip in halves:
            pix = page.get_pixmap(matrix=mat, clip=clip)
            img_path = os.path.join(args.out_dir, f"pdf{pdf_idx+1:02d}_{side}.png")
            pix.save(img_path)
            cmd = [TESSERACT, img_path, "stdout", "--tessdata-dir", TESSDATA, "-l", "ces", "--psm", "3"]
            proc = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
            text = proc.stdout.strip()
            results.append({
                "pdf_page": pdf_idx + 1,
                "side": side,
                "image": img_path,
                "text": text,
            })
            print(f"PDF p.{pdf_idx+1} {side}: {len(text)} chars", flush=True)

    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print(f"Saved {args.out}")


if __name__ == "__main__":
    main()
