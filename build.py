#!/usr/bin/env python3
"""
Pixel-perfect HTML to PDF carousel compiler using macOS Google Chrome.
Standard dimensions: 1080px x 1350px per page (LinkedIn 4:5 document format).
"""

import os
import sys
import subprocess
import argparse

CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

def render(html_path: str, pdf_path: str) -> bool:
    if not os.path.exists(CHROME_PATH):
        print(f"❌ Error: Chrome not found at {CHROME_PATH}")
        return False

    abs_html = os.path.abspath(html_path)
    abs_pdf = os.path.abspath(pdf_path)
    os.makedirs(os.path.dirname(abs_pdf), exist_ok=True)

    cmd = [
        CHROME_PATH,
        "--headless",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={abs_pdf}",
        f"file://{abs_html}"
    ]

    print(f"🚀 Compiling: {html_path} -> {pdf_path}")
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if os.path.exists(abs_pdf) and os.path.getsize(abs_pdf) > 0:
        size_kb = os.path.getsize(abs_pdf) / 1024
        print(f"✅ Generated {pdf_path} ({size_kb:.1f} KB)")
        return True
    else:
        print(f"❌ Compilation failed: {res.stderr}")
        return False

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Compile HTML Carousel to PDF")
    parser.add_argument("html", help="Path to input HTML file")
    parser.add_argument("pdf", help="Path to output PDF file")
    args = parser.parse_args()
    success = render(args.html, args.pdf)
    sys.exit(0 if success else 1)
