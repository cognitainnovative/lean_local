"""
Constructiebeurzen — Progress Report v2
Date: 16 June 2026

Run:
    python report/generate_report_v2.py
"""

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.lib.enums import TA_LEFT, TA_CENTER

OUTPUT = "report/progress_report_16june2026.pdf"

doc = SimpleDocTemplate(
    OUTPUT,
    pagesize=A4,
    leftMargin=2.2 * cm,
    rightMargin=2.2 * cm,
    topMargin=2.5 * cm,
    bottomMargin=2.5 * cm,
)

styles = getSampleStyleSheet()

BLUE   = colors.HexColor("#0d2137")
ACCENT = colors.HexColor("#1e4d80")
ORANGE = colors.HexColor("#f97316")
LIGHT  = colors.HexColor("#f1f5f9")
GREEN  = colors.HexColor("#059669")
RED    = colors.HexColor("#dc2626")
GRAY   = colors.HexColor("#475569")
WHITE  = colors.white

title_style = ParagraphStyle("Title", parent=styles["Title"],
    fontSize=24, textColor=BLUE, spaceAfter=4, alignment=TA_CENTER)

subtitle_style = ParagraphStyle("Subtitle", parent=styles["Normal"],
    fontSize=11, textColor=GRAY, spaceAfter=6, alignment=TA_CENTER)

h1_style = ParagraphStyle("H1", parent=styles["Heading1"],
    fontSize=14, textColor=BLUE, spaceBefore=20, spaceAfter=6)

h2_style = ParagraphStyle("H2", parent=styles["Heading2"],
    fontSize=11, textColor=ACCENT, spaceBefore=12, spaceAfter=4)

body_style = ParagraphStyle("Body", parent=styles["Normal"],
    fontSize=10, leading=15, spaceAfter=6)

bullet_style = ParagraphStyle("Bullet", parent=styles["Normal"],
    fontSize=10, leading=15, leftIndent=14, spaceAfter=3)

note_style = ParagraphStyle("Note", parent=styles["Normal"],
    fontSize=9, textColor=GRAY, leading=13, leftIndent=10, spaceAfter=4)

def h1(text): return Paragraph(text, h1_style)
def h2(text): return Paragraph(text, h2_style)
def body(text): return Paragraph(text, body_style)
def bullet(text): return Paragraph(f"&bull;&nbsp;&nbsp;{text}", bullet_style)
def note(text): return Paragraph(f"<i>{text}</i>", note_style)
def rule(): return HRFlowable(width="100%", thickness=1, color=ORANGE, spaceAfter=6, spaceBefore=2)
def gap(h=8): return Spacer(1, h)

def colored_cell(text, done=True):
    c = GREEN if done else RED
    label = "Done" if done else "Pending"
    return Paragraph(f'<font color="#{c.hexval()[1:]}"><b>{label}</b></font>', body_style)

def status_table(rows):
    data = [["Item", "Status"]] + rows
    t = Table(data, colWidths=[12 * cm, 4.5 * cm])
    t.setStyle(TableStyle([
        ("BACKGROUND",     (0, 0), (-1, 0), BLUE),
        ("TEXTCOLOR",      (0, 0), (-1, 0), WHITE),
        ("FONTNAME",       (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE",       (0, 0), (-1, -1), 9),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [LIGHT, WHITE]),
        ("GRID",           (0, 0), (-1, -1), 0.4, colors.HexColor("#CBD5E1")),
        ("LEFTPADDING",    (0, 0), (-1, -1), 8),
        ("RIGHTPADDING",   (0, 0), (-1, -1), 8),
        ("TOPPADDING",     (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING",  (0, 0), (-1, -1), 5),
        ("VALIGN",         (0, 0), (-1, -1), "MIDDLE"),
    ]))
    return t

def info_table(rows, col_widths=None):
    if col_widths is None:
        col_widths = [5 * cm, 4 * cm, 7.5 * cm]
    t = Table(rows, colWidths=col_widths)
    t.setStyle(TableStyle([
        ("BACKGROUND",     (0, 0), (-1, 0), BLUE),
        ("TEXTCOLOR",      (0, 0), (-1, 0), WHITE),
        ("FONTNAME",       (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE",       (0, 0), (-1, -1), 9),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [LIGHT, WHITE]),
        ("GRID",           (0, 0), (-1, -1), 0.4, colors.HexColor("#CBD5E1")),
        ("LEFTPADDING",    (0, 0), (-1, -1), 8),
        ("RIGHTPADDING",   (0, 0), (-1, -1), 8),
        ("TOPPADDING",     (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING",  (0, 0), (-1, -1), 5),
    ]))
    return t

# ── STORY ──────────────────────────────────────────────────────────────────────
story = []

# Cover
story.append(gap(30))
story.append(Paragraph("Constructiebeurzen.nl", title_style))
story.append(Paragraph("Progress Report — 16 June 2026", subtitle_style))
story.append(Paragraph("Backend · Database · Website Features", subtitle_style))
story.append(rule())
story.append(gap(20))

# ── 1. Overall Status ─────────────────────────────────────────────────────────
story.append(h1("1. Overall Status"))
story.append(body(
    "All core backend and frontend work requested on 16 June 2026 has been completed "
    "and committed to the <b>main</b> branch. The application is connected to the live "
    "Canton Fair PostgreSQL database on Railway. The website is fully functional with "
    "real data from the database."
))
story.append(gap())

story.append(status_table([
    ["Canton Fair DB connected as live data source", "Done"],
    ["New tables added to Canton Fair DB (additive only)", "Done"],
    ["Exhibitor slugs backfilled — 50,180 rows", "Done"],
    ["Category slugs backfilled — 62 rows", "Done"],
    ["Exhibitor detail pages (/exposanten/[slug])", "Done"],
    ["Products + photos on exhibitor page (max 15)", "Done"],
    ["Exhibitor logos from Cloudflare R2", "Done"],
    ["SEO metadata + JSON-LD on every exhibitor page", "Done"],
    ["Exhibitor listing page (/exposanten) with search", "Done"],
    ["Trade show exhibitor cards link to exhibitor pages", "Done"],
    ["Homepage stats pulled live from database", "Done"],
    ["Seed data: 5 trade shows, 5 venues, 4 categories", "Done"],
    ["Real exhibitors with logos + products linked to shows", "Done"],
    ["Listing page filters: logo required + products required", "Done"],
    ["All code type-checked and committed to main", "Done"],
]))
story.append(gap())

# ── 2. Database Changes ───────────────────────────────────────────────────────
story.append(h1("2. Database Changes (Canton Fair DB)"))
story.append(rule())
story.append(body(
    "All changes to the Canton Fair DB are <b>additive only</b> — no existing tables or "
    "columns were dropped or modified. The Canton Fair application continues to work unchanged."
))
story.append(gap(6))

story.append(h2("2.1 New Columns Added"))
story.append(info_table([
    ["Table", "Column Added", "Purpose"],
    ["exhibitors", "slug VARCHAR(255)", "URL-friendly identifier for exhibitor pages"],
    ["categories", "slug VARCHAR(255)", "URL-friendly identifier for category filtering"],
    ["categories", "icon VARCHAR(100)", "Emoji icon shown in category grid"],
    ["categories", "description TEXT", "Short description shown under category name"],
], col_widths=[4.5 * cm, 5 * cm, 7 * cm]))
story.append(gap(6))

story.append(h2("2.2 New Tables Added"))
story.append(info_table([
    ["Table", "Columns", "Purpose"],
    ["venues", "id, name, city, country, address, created_at, updated_at",
     "Locations where Dutch construction fairs are held"],
    ["trade_shows", "id, slug, name, description, long_description, start_date, end_date, venue_id, website, featured, ticket_price, created_at, updated_at",
     "Dutch construction trade fair events"],
    ["_TradeShowCategories", "A (category_id), B (trade_show_id)",
     "Which categories each trade show covers"],
    ["_TradeShowExhibitors", "A (exhibitor_id), B (trade_show_id)",
     "Which exhibitors appear at each trade show"],
], col_widths=[4 * cm, 7 * cm, 5.5 * cm]))
story.append(gap(6))

story.append(h2("2.3 Slug Backfill"))
story.append(body(
    "A Python script (<b>scripts/populate_slugs_fast.py</b>) was written to generate "
    "URL-friendly slugs for all existing exhibitors and categories in bulk. "
    "It uses batch SQL updates of 500 rows per query instead of individual row updates, "
    "completing the entire job in under 60 seconds."
))
story.append(info_table([
    ["Table", "Rows Updated", "Method"],
    ["categories", "62 / 62", "Batch SQL — all complete"],
    ["exhibitors", "50,180 / 50,180", "Batch SQL — all complete"],
], col_widths=[5 * cm, 4 * cm, 7.5 * cm]))
story.append(gap())

# ── 3. New Website Features ───────────────────────────────────────────────────
story.append(h1("3. New Website Features"))
story.append(rule())

story.append(h2("3.1 Individual Exhibitor Pages  —  /exposanten/[slug]"))
story.append(body("Each of the 50,180 exhibitors now has their own page. The page shows:"))
for item in [
    "Company name and logo (from Cloudflare R2 via logo_url column)",
    "Company description",
    "Country / region, telephone, booth number",
    "Up to 15 products with product photo and description",
    "Link to company website",
]:
    story.append(bullet(item))
story.append(body("<b>SEO features on each page:</b>"))
for item in [
    "generateMetadata — title, description, og:image (company logo)",
    "Canonical URL: /exposanten/[slug]",
    "robots: index, follow",
    "JSON-LD structured data: Organization schema + makesOffer with Product items",
]:
    story.append(bullet(item))
story.append(gap(6))

story.append(h2("3.2 Exhibitor Listing Page  —  /exposanten"))
story.append(body(
    "A searchable listing of exhibitors. Only shows exhibitors that have both a logo "
    "and at least one product. Client-side search by company name or description. "
    "Shows first 120 results alphabetically."
))
story.append(gap(6))

story.append(h2("3.3 Exhibitor Cards on Trade Show Pages"))
story.append(body(
    "Exhibitor cards on trade show detail pages (/beurzen/[slug]) are now clickable links "
    "that navigate to the exhibitor's individual page. Company logos are shown as thumbnails "
    "on the cards."
))
story.append(gap(6))

story.append(h2("3.4 Live Homepage Statistics"))
story.append(body(
    "The hero section statistics (Trade Fairs / Exhibitors / Sectors) are now pulled "
    "live from the database instead of being hardcoded. The exhibitor count shows "
    "only exhibitors with a logo and at least one product."
))
story.append(gap(6))

story.append(h2("3.5 Category Fix"))
story.append(body(
    "The homepage 'Browse by category' section and the beurzen filter sidebar now only "
    "show the 4 Dutch construction categories (those with icons). Previously it was "
    "showing all 62+ Canton Fair categories which had no icons."
))
story.append(gap())

# ── 4. Current Seed Data ─────────────────────────────────────────────────────
story.append(h1("4. Seed Data Currently in the Database"))
story.append(rule())
story.append(body(
    "The trade_shows and venues tables are filled with development/dummy data. "
    "This needs to be replaced with real scraped data before go-live."
))
story.append(gap(6))

story.append(h2("4.1 Trade Shows (5 events)"))
story.append(info_table([
    ["Trade Show", "Dates", "Venue"],
    ["Bouwbeurs Utrecht 2026", "15–18 Sep 2026", "Jaarbeurs Utrecht"],
    ["Installatie Amsterdam 2026", "7–9 Oct 2026", "RAI Amsterdam"],
    ["Duurzaam Gebouwd Expo 2026", "19–20 Nov 2026", "Greenpark Almere"],
    ["Interieur & Afwerking Vakbeurs 2026", "11–13 Feb 2027", "Brabanthallen Den Bosch"],
    ["Renovatiebeurs Rotterdam 2027", "22–24 Apr 2027", "Ahoy Rotterdam"],
], col_widths=[7 * cm, 4 * cm, 5.5 * cm]))
story.append(gap(6))

story.append(h2("4.2 Exhibitors Linked to Trade Shows"))
story.append(body(
    "Each trade show is linked to 4 real Canton Fair exhibitors (with logos and products). "
    "These are placeholder links — they should be replaced with actual Dutch construction "
    "companies that exhibit at each fair."
))
story.append(gap())

# ── 5. Data That Still Needs to Be Scraped ────────────────────────────────────
story.append(h1("5. Data That Still Needs to Be Scraped"))
story.append(rule())
story.append(body(
    "The following data does not exist anywhere in the current database and must be "
    "sourced or scraped before the directory can go live with real content."
))
story.append(gap(6))

story.append(h2("5.1 Dutch Construction Fair Events  →  trade_shows table"))
story.append(body("Each real Dutch trade fair needs the following columns filled:"))
story.append(info_table([
    ["Column", "Type", "Where to find it"],
    ["name", "text", "Fair's official website"],
    ["slug", "text", "Generated from name"],
    ["description", "text (short)", "Fair website / press release"],
    ["long_description", "text (long)", "Fair website / about page"],
    ["start_date / end_date", "date", "Fair website / beursagenda.nl"],
    ["venue_id", "FK → venues", "Match to venues table by name"],
    ["website", "URL", "Fair's official domain"],
    ["ticket_price", "text", "Fair website / registration page"],
    ["featured", "boolean", "Manual — mark top fairs as featured"],
], col_widths=[4 * cm, 3.5 * cm, 9 * cm]))
story.append(body("<b>Sources to scrape:</b>"))
for s in [
    "bouwbeurs.nl — Bouwbeurs Utrecht (largest Dutch construction fair)",
    "installatieamsterdam.nl — Installatie Amsterdam",
    "duurzaamgebouwdexpo.nl — Duurzaam Gebouwd Expo",
    "vakbeurs-energie.nl — Vakbeurs Energie",
    "beursagenda.nl — Overview calendar of all Dutch trade fairs",
    "evenementenkalender.nl — Secondary calendar source",
]:
    story.append(bullet(s))
story.append(gap(6))

story.append(h2("5.2 Dutch Exhibitors  →  exhibitors table + _TradeShowExhibitors"))
story.append(body(
    "The current exhibitors are all Chinese Canton Fair companies. For Constructiebeurzen, "
    "Dutch construction companies that actually exhibit at Dutch fairs are needed."
))
story.append(info_table([
    ["Column", "Type", "Where to find it"],
    ["name", "text", "Fair exhibitor list page"],
    ["slug", "text", "Generated from name"],
    ["description", "text", "Company website / KVK"],
    ["company_website", "URL", "Company website"],
    ["logo_url", "URL", "Company website / LinkedIn"],
    ["booth_number", "text", "Fair exhibitor list page"],
    ["country_region", "text", "KVK / company website"],
    ["telephone", "text", "Company website / KVK"],
], col_widths=[4 * cm, 3.5 * cm, 9 * cm]))
story.append(body("<b>Sources to scrape:</b>"))
for s in [
    "bouwbeurs.nl/exposanten — Full exhibitor list for Bouwbeurs",
    "installatieamsterdam.nl/exposanten — Exhibitor list per fair",
    "kvk.nl — Dutch Chamber of Commerce for company details",
    "Company websites — for logos and descriptions",
    "LinkedIn company pages — logos and descriptions as fallback",
]:
    story.append(bullet(s))
story.append(gap(6))

story.append(h2("5.3 Products for Dutch Exhibitors  →  products + product_photos tables"))
story.append(body(
    "Once Dutch exhibitors are scraped, their products should also be scraped "
    "so the individual exhibitor pages show real product content."
))
story.append(info_table([
    ["Column", "Table", "Where to find it"],
    ["title", "products", "Company website / fair catalogue"],
    ["description", "products", "Company website / product page"],
    ["photo_url", "product_photos", "Company website / fair catalogue"],
    ["exhibitor_id", "products", "FK — set after exhibitor is created"],
], col_widths=[4 * cm, 4 * cm, 8.5 * cm]))
story.append(gap(6))

story.append(h2("5.4 Venue Details  →  venues table"))
story.append(body("Confirmed addresses are needed for any new venues not yet in the database:"))
story.append(info_table([
    ["Venue", "City", "Status"],
    ["Jaarbeurs Utrecht", "Utrecht", "In DB (seed data)"],
    ["RAI Amsterdam", "Amsterdam", "In DB (seed data)"],
    ["Ahoy Rotterdam", "Rotterdam", "In DB (seed data)"],
    ["Brabanthallen Den Bosch", "'s-Hertogenbosch", "In DB (seed data)"],
    ["Greenpark Almere", "Almere", "In DB (seed data)"],
    ["Any additional venues", "TBD", "Needs scraping"],
], col_widths=[6 * cm, 4 * cm, 6.5 * cm]))
story.append(gap())

# ── 6. Next Steps ─────────────────────────────────────────────────────────────
story.append(h1("6. Next Steps"))
story.append(rule())

story.append(info_table([
    ["Priority", "Task", "Table(s) Affected"],
    ["1 — High", "Scrape real Dutch trade fair events (dates, descriptions, venues)", "trade_shows, venues"],
    ["2 — High", "Scrape Dutch exhibitor lists from fair websites", "exhibitors, _TradeShowExhibitors"],
    ["3 — High", "Scrape exhibitor logos and descriptions", "exhibitors (logo_url, description)"],
    ["4 — High", "Scrape exhibitor products + product photos", "products, product_photos"],
    ["5 — Medium", "Replace placeholder trade show–exhibitor links with real links", "_TradeShowExhibitors"],
    ["6 — Medium", "Push to Railway and verify on production URL", "—"],
    ["7 — Low", "Add pagination to /exposanten listing (currently 120 limit)", "—"],
    ["8 — Low", "Translate Canton Fair categories to Dutch construction sectors", "categories"],
], col_widths=[3 * cm, 9.5 * cm, 4 * cm]))

story.append(gap(30))
story.append(Paragraph("— End of Report — Constructiebeurzen.nl — 16 June 2026 —", subtitle_style))

# ── build ──────────────────────────────────────────────────────────────────────
doc.build(story)
print(f"Report generated: {OUTPUT}")
