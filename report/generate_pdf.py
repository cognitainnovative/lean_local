from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    HRFlowable, KeepTogether
)
from reportlab.lib.enums import TA_LEFT, TA_CENTER
import re

OUTPUT = r"C:\Users\ashee\Downloads\upwork\cognita\lean_local_file_stack_project\report\project-report.pdf"

# ── Colour palette ────────────────────────────────────────────────────────────
BLUE       = colors.HexColor("#1E3A5F")
LIGHT_BLUE = colors.HexColor("#2D6A9F")
ACCENT     = colors.HexColor("#E8F1F8")
GREY_LINE  = colors.HexColor("#CCCCCC")
CODE_BG    = colors.HexColor("#F4F4F4")
CODE_FG    = colors.HexColor("#333333")
WHITE      = colors.white

# ── Document ──────────────────────────────────────────────────────────────────
doc = SimpleDocTemplate(
    OUTPUT,
    pagesize=A4,
    leftMargin=20*mm, rightMargin=20*mm,
    topMargin=20*mm,  bottomMargin=20*mm,
    title="Project Report — Constructiebeurzen Directory",
    author="Cognita Innovative",
)

W = A4[0] - 40*mm   # usable width

# ── Styles ────────────────────────────────────────────────────────────────────
base = getSampleStyleSheet()

def S(name, **kw):
    return ParagraphStyle(name, **kw)

sTitle = S("sTitle",
    fontName="Helvetica-Bold", fontSize=22,
    textColor=WHITE, alignment=TA_CENTER,
    spaceAfter=4)

sMeta = S("sMeta",
    fontName="Helvetica", fontSize=10,
    textColor=WHITE, alignment=TA_CENTER,
    spaceAfter=2)

sH2 = S("sH2",
    fontName="Helvetica-Bold", fontSize=14,
    textColor=BLUE,
    spaceBefore=14, spaceAfter=4)

sH3 = S("sH3",
    fontName="Helvetica-Bold", fontSize=11,
    textColor=LIGHT_BLUE,
    spaceBefore=10, spaceAfter=3)

sBody = S("sBody",
    fontName="Helvetica", fontSize=9.5,
    leading=14, spaceAfter=6)

sBullet = S("sBullet",
    fontName="Helvetica", fontSize=9.5,
    leading=14, spaceAfter=3,
    leftIndent=14, bulletIndent=0)

sCode = S("sCode",
    fontName="Courier", fontSize=8.5,
    leading=12, textColor=CODE_FG,
    leftIndent=8, spaceAfter=6,
    backColor=CODE_BG)

# ── Helper: inline formatting ─────────────────────────────────────────────────
def fmt(text):
    """Convert **bold**, `code`, and — to reportlab XML."""
    text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    text = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', text)
    text = re.sub(r'`([^`]+)`',
                  r'<font name="Courier" color="#555555">\1</font>', text)
    text = text.replace("↔", "-")
    text = text.replace("→", "-&gt;")
    return text

# ── Cover block ───────────────────────────────────────────────────────────────
def cover_block():
    data = [[
        Paragraph("Project Report", sTitle),
    ],[
        Paragraph("Constructiebeurzen Directory", sTitle),
    ],[
        Paragraph("Date: 2026-06-11  |  Branch: main  |  Author: Cognita Innovative", sMeta),
    ]]
    t = Table([[row[0]] for row in data], colWidths=[W])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (-1,-1), BLUE),
        ("TOPPADDING",    (0,0), (-1,-1), 8),
        ("BOTTOMPADDING", (0,0), (-1,-1), 8),
        ("LEFTPADDING",   (0,0), (-1,-1), 12),
        ("RIGHTPADDING",  (0,0), (-1,-1), 12),
        ("ROUNDEDCORNERS", [6]),
    ]))
    return t

# ── Generic table builder ─────────────────────────────────────────────────────
def md_table(rows, col_widths=None):
    """rows: list[list[str]]  (first row = header)"""
    header = rows[0]
    body   = rows[1:]

    def cell(txt, bold=False):
        s = S("tc", fontName="Helvetica-Bold" if bold else "Helvetica",
              fontSize=9, leading=12)
        return Paragraph(fmt(txt), s)

    table_data = [[cell(h, bold=True) for h in header]]
    for row in body:
        table_data.append([cell(c) for c in row])

    if col_widths is None:
        col_widths = [W / len(header)] * len(header)

    t = Table(table_data, colWidths=col_widths, repeatRows=1)
    style = [
        ("BACKGROUND",    (0, 0), (-1, 0),  BLUE),
        ("TEXTCOLOR",     (0, 0), (-1, 0),  WHITE),
        ("BACKGROUND",    (0, 1), (-1, -1), ACCENT),
        ("ROWBACKGROUNDS",(0, 1), (-1, -1), [WHITE, ACCENT]),
        ("GRID",          (0, 0), (-1, -1), 0.4, GREY_LINE),
        ("TOPPADDING",    (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
        ("LEFTPADDING",   (0, 0), (-1, -1), 6),
        ("RIGHTPADDING",  (0, 0), (-1, -1), 6),
        ("VALIGN",        (0, 0), (-1, -1), "TOP"),
    ]
    t.setStyle(TableStyle(style))
    return t

# ── Code block ────────────────────────────────────────────────────────────────
def code_block(lines):
    text = "\n".join(lines)
    text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    text = text.replace("\n", "<br/>")
    t = Table([[Paragraph(text, sCode)]], colWidths=[W])
    t.setStyle(TableStyle([
        ("BACKGROUND",    (0,0), (-1,-1), CODE_BG),
        ("BOX",           (0,0), (-1,-1), 0.5, GREY_LINE),
        ("TOPPADDING",    (0,0), (-1,-1), 6),
        ("BOTTOMPADDING", (0,0), (-1,-1), 6),
        ("LEFTPADDING",   (0,0), (-1,-1), 8),
        ("RIGHTPADDING",  (0,0), (-1,-1), 8),
    ]))
    return t

# ── Parse markdown → flowables ────────────────────────────────────────────────
def parse(md_path):
    with open(md_path, encoding="utf-8") as f:
        lines = f.readlines()

    story = []
    i = 0
    in_code = False
    code_lines = []

    story.append(cover_block())
    story.append(Spacer(1, 8*mm))

    def flush_code():
        nonlocal code_lines
        if code_lines:
            story.append(code_block(code_lines))
            story.append(Spacer(1, 4))
            code_lines = []

    while i < len(lines):
        raw = lines[i].rstrip("\n")

        # fenced code block
        if raw.strip().startswith("```"):
            if in_code:
                in_code = False
                flush_code()
            else:
                in_code = True
            i += 1
            continue

        if in_code:
            code_lines.append(raw)
            i += 1
            continue

        # HR
        if re.match(r'^-{3,}$', raw.strip()):
            story.append(HRFlowable(width=W, thickness=0.5, color=GREY_LINE,
                                     spaceAfter=4, spaceBefore=4))
            i += 1
            continue

        # H1 — skip (already in cover)
        if raw.startswith("# "):
            i += 1
            continue

        # H2
        if raw.startswith("## "):
            text = raw[3:].strip()
            story.append(Paragraph(fmt(text), sH2))
            story.append(HRFlowable(width=W, thickness=1, color=LIGHT_BLUE,
                                     spaceAfter=4))
            i += 1
            continue

        # H3
        if raw.startswith("### "):
            text = raw[4:].strip()
            story.append(Paragraph(fmt(text), sH3))
            i += 1
            continue

        # Markdown table
        if raw.strip().startswith("|") and "|" in raw:
            # collect all table lines
            tlines = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                tlines.append(lines[i].rstrip("\n"))
                i += 1
            # filter separator row
            rows = []
            for tl in tlines:
                cells = [c.strip() for c in tl.strip("|").split("|")]
                if re.match(r'^[-:]+$', cells[0].replace(" ", "")):
                    continue
                rows.append(cells)
            if len(rows) >= 2:
                # auto widths by column count
                ncols = len(rows[0])
                story.append(md_table(rows))
                story.append(Spacer(1, 6))
            continue

        # Bullet (- or *)
        m = re.match(r'^(\s*)[*\-] (.+)', raw)
        if m:
            indent = len(m.group(1))
            text = m.group(2)
            bullet_style = ParagraphStyle(
                "bullet_dyn",
                parent=sBullet,
                leftIndent=14 + indent*4,
                bulletIndent=indent*4,
            )
            story.append(Paragraph(fmt(text), bullet_style,
                                    bulletText="•"))
            i += 1
            continue

        # Numbered list
        m = re.match(r'^\d+\. (.+)', raw)
        if m:
            text = m.group(1)
            story.append(Paragraph(fmt(text), sBullet, bulletText="•"))
            i += 1
            continue

        # Empty line
        if raw.strip() == "":
            story.append(Spacer(1, 4))
            i += 1
            continue

        # Normal paragraph
        story.append(Paragraph(fmt(raw.strip()), sBody))
        i += 1

    return story

# ── Build ─────────────────────────────────────────────────────────────────────
MD = r"C:\Users\ashee\Downloads\upwork\cognita\lean_local_file_stack_project\report\project-report.md"
story = parse(MD)
doc.build(story)
print(f"PDF written to: {OUTPUT}")
