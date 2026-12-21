"""
Master Production Pipeline CLI for Euclid's Elements (Books I–XIII).
Runs the standardized, reproducible conversion workflow for any Book N:
  Stage 1: Perseus XML extraction (GRC Heiberg + EN Heath: Defs, Postulates, CNs, Props + auto-split)
  Stage 2: Servít (1907) PDF 2-up splitting + Tesseract 5.4 Czech OCR (optional if PDF pages given)
  Stage 3: Paragraph-chunked Gemma OCR refinement + 4-part alignment + long-proof atomic decomposition
  Stage 4: Automated corpus validation (5 layers, OCR artifacts, GRC<->Latin letters, math sanity, granularity)
  Stage 5: Cross-book Dependency DAG rebuild (CZ & EN)
  Stage 6: Final-state SVG preview export + unified modular web app bundle (`web/index.html`)

Usage examples:
  # Rebuild DAG, SVG previews, and unified web app for all currently aligned books:
  python scripts/run_book_pipeline.py --rebuild-web

  # Extract & process a new Book (e.g. Book III from PDF pages 21-38):
  python scripts/run_book_pipeline.py --book 3 --pdf-start 21 --pdf-end 38
"""
import argparse
import os
import subprocess
import sys


def run_step(label, cmd):
    print(f"\n=== [{label}] ===", flush=True)
    print("  >", " ".join(cmd), flush=True)
    proc = subprocess.run(cmd)
    if proc.returncode != 0:
        print(f"FAILED at stage [{label}] (exit code {proc.returncode})", file=sys.stderr)
        sys.exit(proc.returncode)


def main():
    parser = argparse.ArgumentParser(description="Master production pipeline for Euclid's Elements books.")
    parser.add_argument("--book", type=int, help="Target book number (e.g. 3)")
    parser.add_argument("--pdf-start", type=int, help="First 1-based PDF page in Servít 1907 PDF")
    parser.add_argument("--pdf-end", type=int, help="Last 1-based PDF page in Servít 1907 PDF")
    parser.add_argument(
        "--model-mode",
        choices=["large", "local-gemma"],
        default="large",
        help="Model mode for OCR cleanup, alignment & Czech modernization (default: 'large' — uses only the large model, never local Gemma).",
    )
    parser.add_argument("--skip-gemma-mod", action="store_true", help="Legacy alias for --model-mode large")
    parser.add_argument("--rebuild-web", action="store_true", help="Rebuild DAG, SVG previews, and unified web app")
    args = parser.parse_args()

    py = sys.executable
    use_large_only = (args.model_mode == "large") or args.skip_gemma_mod

    if args.book:
        n = args.book
        perseus_out = f"data/book{n}_grc_eng.json"
        run_step(f"1. Perseus XML Extract (Book {n})", [py, "scripts/extract_perseus.py", "--book", str(n), "--out", perseus_out])

        if args.pdf_start and args.pdf_end:
            ocr_out = f"ocr_work/raw_ocr_book{n}_p{args.pdf_start}_{args.pdf_end}.json"
            run_step(
                f"2. Tesseract Czech OCR (Book {n}, PDF p.{args.pdf_start}-{args.pdf_end})",
                [py, "scripts/ocr_servit.py", "--start", str(args.pdf_start), "--end", str(args.pdf_end), "--out", ocr_out],
            )

        servit_raw = f"ocr_work/servit_raw_book{n}.json"
        aligned_out = f"data/book{n}_aligned.json"
        gold_script = f"scripts/build_book{n}_gold.py"
        if use_large_only and os.path.exists(gold_script):
            run_step(f"3. Large-Model Verse-by-Verse Gold Build (Book {n}, no local Gemma)", [py, gold_script])
            rep_out = f"data/validation_report_book{n}.json"
            run_step(f"4. Validate Corpus (Book {n})", [py, "scripts/validate_corpus.py", aligned_out, rep_out])
        elif os.path.exists(servit_raw):
            cmd = [py, "scripts/process_book.py", "--book", str(n), "--perseus", perseus_out, "--servit-raw", servit_raw, "--out", aligned_out]
            if use_large_only:
                cmd.append("--skip-gemma-mod")
            run_step(f"3. Align + Atomic Split (Book {n}, mode={args.model_mode})", cmd)
            run_step(f"3b. Multilingual Atomic Proof Split (Book {n})", [py, "scripts/analyze_and_split_proofs.py", "--apply", aligned_out])

            rep_out = f"data/validation_report_book{n}.json"
            run_step(f"4. Validate Corpus (Book {n})", [py, "scripts/validate_corpus.py", aligned_out, rep_out])
        else:
            print(f"\n[NOTE] {servit_raw} not found yet. Split raw OCR into {servit_raw}, then re-run to process Book {n}.")

    if args.rebuild_web or not args.book:
        run_step("4b. Sync Explicit Definition & Proposition Citations", [py, "scripts/sync_explicit_deps.py"])
        run_step("5. Rebuild Cross-Book Dependency DAG (CZ & EN)", [py, "scripts/build_dependency_graph.py"])
        run_step("6. Bundle Geometry Builders (Books I–XIII)", [py, "scripts/build_web_app.py", "--builders-only"])
        run_step("7. Export Final-State SVG Previews (all books + foundations)", ["node", "scripts/export_svg_previews.mjs"])
        run_step("8. Bundle Unified Offline Web App (web/)", [py, "scripts/build_web_app.py"])
        print("\nALL DONE -> Open web/index.html in any browser (offline file:/// supported).")


if __name__ == "__main__":
    main()
