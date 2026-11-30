"""Export each storyboard beat, illustrated with a still from the draft."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
from xml.sax.saxutils import escape
import sys

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parent
FRAME_OFFSETS = {
    ("01", 0): 0.75, ("01", 2): 0.47,
    ("02", 0): 0.49, ("02", 1): 0.48,
    ("03", 6): 0.12, ("03", 7): 0.63,
    ("04", 0): 0.40,
    ("05", 3): 0.42,
    ("06", 5): 0.28,
    ("07", 3): 1.72,
    ("09", 0): 0.66, ("09", 1): 0.37,
}


def chapters():
    for section in (ROOT / "STORYBOARD.md").read_text().split("\n## ")[1:]:
        lines = section.splitlines()
        heading = lines[0]
        number = heading[:2]
        voice = next(line[2:] for line in lines if line.startswith("> "))
        beats = []
        for line in lines:
            if line.startswith("| ") and line[2].isdigit():
                time, spoken, action = (field.strip() for field in line.strip("|").split("|"))
                beats.append((float(time), spoken, action))
        yield number, heading, voice, beats


def paragraph(c, text, left, top, width, font, size, leading, color):
    style = ParagraphStyle("text", fontName=font, fontSize=size, leading=leading,
                           alignment=TA_LEFT, textColor=HexColor(color))
    item = Paragraph(escape(text), style)
    _, height = item.wrap(width, 120)
    item.drawOn(c, left, top - height)


def write_pdf(video, output):
    for name, suffix in [("Noto", "Regular"), ("NotoBold", "Bold")]:
        pdfmetrics.registerFont(
            TTFont(name, ROOT / f"media/fonts/NotoSans-{suffix}.ttf")
        )

    width, height = A4
    pdf = canvas.Canvas(output, pagesize=A4)
    pdf.setTitle("BSDO V6 – Storyboard")
    margin = 32
    thumbnail_width = 184
    thumbnail_height = thumbnail_width * 9 / 16
    page = 0
    parts = list(chapters())

    with TemporaryDirectory(prefix="bsdo-v6-board-") as directory:
        files = {}
        tasks = []
        for number, _, _, beats in parts:
            for i, (time, _, _) in enumerate(beats):
                offset = FRAME_OFFSETS.get((number, i), 0.32)
                key = (number, i)
                files[key] = Path(directory) / f"{number}-{i}.jpg"
                tasks.append((time + offset, files[key]))

        def grab(task):
            time, path = task
            run(["ffmpeg", "-v", "error", "-ss", f"{time:.3f}", "-i", video,
                 "-frames:v", "1", "-threads", "1", "-q:v", "3", str(path)],
                check=True)

        with ThreadPoolExecutor(max_workers=4) as executor:
            list(executor.map(grab, tasks))

        for number, heading, voice, beats in parts:
            for first in range(0, len(beats), 5):
                page += 1
                pdf.setFillColor(HexColor("#EDF4EC"))
                pdf.rect(0, 0, width, height, fill=1, stroke=0)
                pdf.setFillColor(HexColor("#005812"))
                pdf.rect(0, height - 7, width, 7, fill=1, stroke=0)
                paragraph(pdf, "BSDO BUSINESS PLATFORM · STORYBOARD V6", margin,
                          height - 32, width - 2 * margin, "NotoBold", 9, 12, "#005812")
                paragraph(pdf, heading, margin, height - 56, width - 2 * margin,
                          "NotoBold", 17, 23, "#092F23")
                paragraph(pdf, voice, margin, height - 91, width - 2 * margin,
                          "Noto", 10, 14, "#234A36")
                for i, (time, spoken, action) in enumerate(beats[first:first + 5], first):
                    top = height - 157 - ((i - first) * 127)
                    pdf.setFillColor(HexColor("#FFFFFF"))
                    pdf.roundRect(margin - 4, top - 107, width - 2 * margin + 8,
                                  116, 7, fill=1, stroke=0)
                    pdf.drawImage(str(files[number, i]), margin, top - thumbnail_height,
                                  thumbnail_width, thumbnail_height)
                    x = margin + thumbnail_width + 15
                    space = width - margin - x
                    paragraph(pdf, f"{time:.2f} s", x, top, space, "NotoBold", 9, 12, "#005812")
                    paragraph(pdf, spoken, x, top - 17, space, "NotoBold", 10, 12, "#092F23")
                    paragraph(pdf, action, x, top - 49, space, "Noto", 10, 14, "#234A36")
                paragraph(pdf, f"Ảnh trích từ bản nháp 360p · {page}", margin, 25,
                          width - 2 * margin, "Noto", 8, 10, "#335848")
                pdf.showPage()
        pdf.save()


if __name__ == "__main__":
    write_pdf(*sys.argv[1:])
