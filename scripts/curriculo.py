# /// script
# requires-python = ">=3.12"
# dependencies = ["reportlab"]
# ///
"""Gera public/curriculo.pdf a partir de src/content/resume.json. Uso: uv run scripts/curriculo.py"""

import json
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).parent.parent
OUTPUT = ROOT / "public" / "curriculo.pdf"
INK = HexColor("#1c1c1c")
SOFT = HexColor("#555555")

resume = json.loads((ROOT / "src/content/resume.json").read_text(encoding="utf-8"))

base = ParagraphStyle("base", fontName="Helvetica", fontSize=9.6, leading=12.6, textColor=INK)
name = ParagraphStyle(
    "name", base, fontName="Helvetica-Bold", fontSize=21, leading=26, alignment=TA_CENTER
)
contact = ParagraphStyle("contact", base, alignment=TA_CENTER, leading=15)
heading = ParagraphStyle(
    "heading", base, fontName="Helvetica-Bold", fontSize=11, leading=14, spaceBefore=9
)
job = ParagraphStyle("job", base, fontName="Helvetica-Bold", fontSize=10.4, leading=13)
period = ParagraphStyle(
    "period", base, fontName="Helvetica-Oblique", fontSize=9, textColor=SOFT, spaceAfter=2
)
bullet = ParagraphStyle("bullet", base, leftIndent=10, bulletIndent=1, spaceAfter=1)


def link(label: str, url: str) -> str:
    return f'<a href="{escape(url)}">{escape(label)}</a>'


def section(title: str, blocks: list[list]) -> list:
    line = HRFlowable(width="100%", thickness=0.9, color=INK, spaceBefore=1, spaceAfter=4)
    first, *others = blocks
    return [
        KeepTogether([Paragraph(title.upper(), heading), line, *first]),
        *(KeepTogether(block) for block in others),
    ]


def bullets(items: list[str]) -> list:
    return [Paragraph(escape(item), bullet, bulletText="•") for item in items]


def experience(entry: dict) -> list:
    sector = f" ({entry['sector']})" if "sector" in entry else ""
    return [
        Paragraph(escape(f"{entry['role']} — {entry['company']}{sector}"), job),
        Paragraph(f"{entry['start']} – {entry['end']}", period),
        *bullets(entry["items"]),
        Spacer(1, 5),
    ]


def number_page(canvas, document) -> None:
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(HexColor("#8a8a8a"))
    canvas.drawCentredString(A4[0] / 2, 9 * mm, f"Página {document.page}")


phone = "tel:+55" + "".join(filter(str.isdigit, resume["phone"]))
separator = "  •  "
story = [
    Paragraph(resume["name"].upper(), name),
    Paragraph(
        separator.join(
            [
                link(resume["email"], f"mailto:{resume['email']}"),
                link(resume["phone"], phone),
                escape(resume["city"]),
            ]
        ),
        contact,
    ),
    Paragraph(separator.join(link(*item) for item in resume["links"].items()), contact),
    *section("Resumo profissional", [[Paragraph(escape(resume["summary"]), base)]]),
    *section(
        "Competências",
        [
            [Paragraph(f"<b>{escape(skill['area'])}:</b> {escape(skill['items'])}", base)]
            for skill in resume["skills"]
        ],
    ),
    *section("Experiência profissional", [experience(entry) for entry in resume["jobs"]]),
    *section(
        "Formação acadêmica",
        [
            [
                Paragraph(
                    f"<b>{escape(entry['course'])}</b> — {escape(entry['school'])}, {entry['period']}",
                    base,
                )
            ]
            for entry in resume["education"]
        ],
    ),
    *section("Certificações e cursos", [bullets(resume["certificates"] + resume["courses"])]),
    *section("Idiomas", [[Paragraph(escape(separator.join(resume["languages"])), base)]]),
]

SimpleDocTemplate(
    str(OUTPUT),
    pagesize=A4,
    leftMargin=18 * mm,
    rightMargin=18 * mm,
    topMargin=14 * mm,
    bottomMargin=15 * mm,
    title="Currículo de Wesley Junior, Desenvolvedor Full Stack",
    author=resume["name"],
    lang="pt-BR",
).build(story, onFirstPage=number_page, onLaterPages=number_page)
print(OUTPUT)
