from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.lib.enums import TA_LEFT, TA_CENTER

OUTPUT = "report/migration_report.pdf"

doc = SimpleDocTemplate(
    OUTPUT,
    pagesize=A4,
    leftMargin=2.2 * cm,
    rightMargin=2.2 * cm,
    topMargin=2.5 * cm,
    bottomMargin=2.5 * cm,
)

styles = getSampleStyleSheet()

# ── custom styles ──────────────────────────────────────────────────────────────
BLUE   = colors.HexColor("#1E3A5F")
ACCENT = colors.HexColor("#2E86AB")
LIGHT  = colors.HexColor("#F0F4F8")
GREEN  = colors.HexColor("#27AE60")
ORANGE = colors.HexColor("#E67E22")
GRAY   = colors.HexColor("#7F8C8D")

title_style = ParagraphStyle("ReportTitle", parent=styles["Title"],
    fontSize=22, textColor=BLUE, spaceAfter=4, alignment=TA_CENTER)

subtitle_style = ParagraphStyle("Subtitle", parent=styles["Normal"],
    fontSize=11, textColor=GRAY, spaceAfter=20, alignment=TA_CENTER)

h1_style = ParagraphStyle("H1", parent=styles["Heading1"],
    fontSize=14, textColor=BLUE, spaceBefore=18, spaceAfter=6,
    borderPad=0)

h2_style = ParagraphStyle("H2", parent=styles["Heading2"],
    fontSize=11, textColor=ACCENT, spaceBefore=12, spaceAfter=4)

body_style = ParagraphStyle("Body", parent=styles["Normal"],
    fontSize=10, leading=15, spaceAfter=6)

bullet_style = ParagraphStyle("Bullet", parent=styles["Normal"],
    fontSize=10, leading=15, leftIndent=14, spaceAfter=3,
    bulletIndent=4)

note_style = ParagraphStyle("Note", parent=styles["Normal"],
    fontSize=9, textColor=GRAY, leading=13, leftIndent=10, spaceAfter=4)

def h1(text):
    return Paragraph(text, h1_style)

def h2(text):
    return Paragraph(text, h2_style)

def body(text):
    return Paragraph(text, body_style)

def bullet(text):
    return Paragraph(f"&bull;&nbsp;&nbsp;{text}", bullet_style)

def note(text):
    return Paragraph(f"<i>{text}</i>", note_style)

def rule():
    return HRFlowable(width="100%", thickness=1, color=ACCENT, spaceAfter=6, spaceBefore=2)

def gap(h=8):
    return Spacer(1, h)

def status_table(rows):
    data = [["Item", "Status"]] + rows
    t = Table(data, colWidths=[11 * cm, 5.5 * cm])
    t.setStyle(TableStyle([
        ("BACKGROUND",   (0, 0), (-1, 0), BLUE),
        ("TEXTCOLOR",    (0, 0), (-1, 0), colors.white),
        ("FONTNAME",     (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE",     (0, 0), (-1, -1), 9),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [LIGHT, colors.white]),
        ("GRID",         (0, 0), (-1, -1), 0.4, colors.HexColor("#CCCCCC")),
        ("LEFTPADDING",  (0, 0), (-1, -1), 8),
        ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING",   (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING",(0, 0), (-1, -1), 5),
        ("VALIGN",       (0, 0), (-1, -1), "MIDDLE"),
    ]))
    return t

def schema_table(rows, col_widths=None):
    if col_widths is None:
        col_widths = [5 * cm, 4.5 * cm, 7 * cm]
    t = Table(rows, colWidths=col_widths)
    t.setStyle(TableStyle([
        ("BACKGROUND",   (0, 0), (-1, 0), BLUE),
        ("TEXTCOLOR",    (0, 0), (-1, 0), colors.white),
        ("FONTNAME",     (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE",     (0, 0), (-1, -1), 9),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [LIGHT, colors.white]),
        ("GRID",         (0, 0), (-1, -1), 0.4, colors.HexColor("#CCCCCC")),
        ("LEFTPADDING",  (0, 0), (-1, -1), 8),
        ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING",   (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING",(0, 0), (-1, -1), 5),
    ]))
    return t

# ── story ──────────────────────────────────────────────────────────────────────
story = []

# Cover
story.append(gap(30))
story.append(Paragraph("Constructiebeurzen", title_style))
story.append(Paragraph("Database &amp; Backend Migration Report", subtitle_style))
story.append(Paragraph("Date: 15 June 2026", subtitle_style))
story.append(rule())
story.append(gap(16))

# ── 1. Summary ────────────────────────────────────────────────────────────────
story.append(h1("1. Summary"))
story.append(body(
    "This report covers the backend restructuring of the Constructiebeurzen project. "
    "The goal is to replace the original mock-data setup (typed seed files, string IDs) "
    "with a real PostgreSQL database aligned to the Canton Fair live DB structure, "
    "while adding the four tables needed for a multi-event trade-fair directory."
))
story.append(gap())

story.append(status_table([
    ["Prisma schema rewritten (Int IDs, @@map annotations)", "Done"],
    ["New tables: venues, trade_shows", "Done"],
    ["Added: slug to exhibitors, slug + icon to categories", "Done"],
    ["TypeScript types updated (id: number)", "Done"],
    ["Repository updated (companyWebsite mapping)", "Done"],
    ["Seed data refactored (slug-based upserts)", "Done"],
    ["Migration script written (migrate-canton-fair.ts)", "Done"],
    ["DB force-reset + schema applied to Railway", "Done"],
    ["Dev seed loaded (5 fairs, 8 exhibitors, 4 categories)", "Done"],
    ["Canton Fair data migration — categories (62)", "Done"],
    ["Canton Fair data migration — exhibitors", "In Progress"],
    ["Canton Fair data migration — category links", "Pending"],
]))
story.append(gap())

# ── 2. What Changed ───────────────────────────────────────────────────────────
story.append(h1("2. What Changed in the Backend"))
story.append(rule())

story.append(h2("2.1 ID Type"))
story.append(body(
    "All primary keys changed from <b>String</b> to <b>Int (autoincrement)</b> to align "
    "with the Canton Fair DB convention. This required updating:"
))
for item in [
    "prisma/schema.prisma — all models",
    "src/lib/types.ts — id: string → id: number across Category, Venue, Exhibitor, TradeShow",
    "src/lib/repository.ts — categoryId filter type, getExhibitorsByIds / getCategoriesByIds signatures",
    "src/data/*.ts — removed hardcoded string IDs; seed now uses slug-based upserts",
    "prisma/seed.ts — rewritten to look up records by slug instead of id",
]:
    story.append(bullet(item))
story.append(gap())

story.append(h2("2.2 Column Mapping"))
story.append(body(
    "Prisma @map / @@map annotations are used so the app code stays in camelCase "
    "while the DB columns follow the Canton Fair snake_case convention."
))
story.append(schema_table([
    ["Prisma field", "DB column", "Table"],
    ["companyWebsite", "company_website", "exhibitors"],
    ["boothNumber", "booth_number", "exhibitors"],
    ["logoUrl", "logo_url", "exhibitors"],
    ["countryRegion", "country_region", "exhibitors"],
    ["deletedAt", "deleted_at", "exhibitors"],
    ["phaseLabel", "phase_label", "categories"],
    ["longDescription", "long_description", "trade_shows"],
    ["startDate / endDate", "start_date / end_date", "trade_shows"],
    ["ticketPrice", "ticket_price", "trade_shows"],
    ["venueId", "venue_id", "trade_shows"],
    ["createdAt / updatedAt", "created_at / updated_at", "all tables"],
]))
story.append(gap())

# ── 3. Tables ────────────────────────────────────────────────────────────────
story.append(h1("3. Tables Overview"))
story.append(rule())

story.append(h2("3.1 Reused from Canton Fair DB"))
story.append(body(
    "These tables exist in the Canton Fair DB and are used as-is in the "
    "Constructiebeurzen DB. Minor additions (slug, icon) were made where noted."
))
story.append(schema_table([
    ["Table", "Changes", "Purpose"],
    ["exhibitors", "Added: slug (unique)", "Exhibiting companies at a fair"],
    ["categories", "Added: slug, icon, description", "Sector taxonomy for filtering"],
    ["exhibitor_categories*", "None", "Many-to-many: exhibitor ↔ category"],
], col_widths=[4.5 * cm, 5.5 * cm, 6.5 * cm]))
story.append(note("* Managed by Prisma as _ExhibitorCategories implicit join table."))
story.append(gap())

story.append(h2("3.2 New Tables (not in Canton Fair DB)"))
story.append(body(
    "The Canton Fair is a single annual event; Constructiebeurzen is a directory of "
    "multiple events. These four tables cover the multi-event concept."
))
story.append(schema_table([
    ["Table", "Key Columns", "Purpose"],
    ["venues", "id, name, city, country, address", "Physical locations where fairs are held"],
    ["trade_shows", "id, slug, name, start_date, end_date, venue_id, featured, ticket_price", "The trade fair events themselves"],
    ["_TradeShowCategories*", "A (tradeshow_id), B (category_id)", "Which categories a fair covers"],
    ["_TradeShowExhibitors*", "A (tradeshow_id), B (exhibitor_id)", "Which exhibitors appear at a fair"],
], col_widths=[4.5 * cm, 6 * cm, 6 * cm]))
story.append(note("* Prisma implicit many-to-many junction tables — managed automatically."))
story.append(gap())

story.append(h2("3.3 Canton Fair Tables Available for Future Use"))
story.append(body("These exist in the Canton Fair DB and can be adopted later without a migration:"))
col2 = [4.5 * cm, 12 * cm]
story.append(schema_table([
    ["Table", "Use Case"],
    ["seminars / seminar_registrations", "Sessions and talks scheduled at a fair"],
    ["floor_maps", "SVG venue floor plans per hall/phase"],
    ["booths", "Normalised booth records (hall, floor, number)"],
    ["search_history", "User search analytics"],
    ["users / verifications", "Auth and professional verification"],
    ["booth_visits / saved_booths / booth_notes", "Visitor engagement tracking"],
    ["products / product_photos", "Exhibitor product listings"],
], col_widths=col2))
story.append(gap())

# ── 4. Data Migration ─────────────────────────────────────────────────────────
story.append(h1("4. Data Migration (Canton Fair → Constructiebeurzen)"))
story.append(rule())

story.append(body(
    "The migration script <b>scripts/migrate-canton-fair.ts</b> runs in three steps "
    "against the Canton Fair source DB and writes into the Constructiebeurzen DB using Prisma. "
    "It is idempotent — safe to re-run."
))

story.append(schema_table([
    ["Step", "What it does", "Status"],
    ["1 — Categories", "Reads all 62 Canton Fair categories, generates slugs, upserts into categories table", "Done (62 rows)"],
    ["2 — Exhibitors", "Reads all non-deleted exhibitors, generates slugs, upserts into exhibitors table", "In Progress"],
    ["3 — Links", "Reads exhibitor_categories, maps old IDs to new IDs, sets category connections", "Pending"],
], col_widths=[3.5 * cm, 9 * cm, 4 * cm]))
story.append(gap())
story.append(note(
    "Trade shows and venues are not migrated from Canton Fair — they do not exist there. "
    "They are loaded via the dev seed (5 Dutch construction fairs) and will be replaced "
    "with real data once scraped."
))
story.append(gap())

# ── 5. Scraped Data Needed ────────────────────────────────────────────────────
story.append(h1("5. Data That Still Needs to Be Scraped / Sourced"))
story.append(rule())

story.append(body(
    "The following data does not exist in the Canton Fair DB and needs to be collected "
    "from external sources before the directory goes live."
))

story.append(h2("5.1 Trade Show Events"))
story.append(body("Each Dutch construction trade fair needs:"))
for f in [
    "Name, slug, description (short + long), dates (start/end)",
    "Venue name, city, address",
    "Category tags (which sectors the fair covers)",
    "Official website URL",
    "Ticket price (or 'free for professionals')",
    "Featured flag (for homepage highlights)",
]:
    story.append(bullet(f))
story.append(body("Sources to scrape / check:"))
for s in [
    "bouwbeurs.nl — Bouwbeurs Utrecht",
    "installatieamsterdam.nl — Installatie Amsterdam",
    "vakbeurs.nl / beursagenda.nl — general Dutch fair calendar",
    "duurzaamgebouwd.nl — Duurzaam Gebouwd Expo",
    "jaarbeursutrecht.nl, ahoy.nl, rai.nl — venue details",
]:
    story.append(bullet(s))
story.append(gap())

story.append(h2("5.2 Exhibitor Data (Dutch Construction)"))
story.append(body(
    "The Canton Fair exhibitors are Chinese/international. For Constructiebeurzen, "
    "Dutch construction exhibitors are needed:"
))
for f in [
    "Dutch company name + slug",
    "Description in Dutch",
    "Company website",
    "Logo URL",
    "Booth number / hall at each fair they attend",
    "Category tags",
]:
    story.append(bullet(f))
story.append(body("Sources:"))
for s in [
    "Individual fair exhibitor list pages (e.g. bouwbeurs.nl/exposanten)",
    "KVK (Dutch Chamber of Commerce) for company details",
    "Company websites for logos and descriptions",
]:
    story.append(bullet(s))
story.append(gap())

story.append(h2("5.3 Category Enrichment"))
story.append(body("The 62 migrated Canton Fair categories are in Chinese/English. For Constructiebeurzen:"))
for f in [
    "Dutch category names (translate / replace)",
    "Icon emoji per category",
    "Short description in Dutch",
    "Map Canton Fair categories to Dutch construction sectors",
]:
    story.append(bullet(f))
story.append(gap())

story.append(h2("5.4 Venue Details"))
story.append(body("Each Dutch fair venue needs a confirmed address and city:"))
story.append(schema_table([
    ["Venue", "City", "Status"],
    ["Jaarbeurs Utrecht", "Utrecht", "Seeded (dev data)"],
    ["RAI Amsterdam", "Amsterdam", "Seeded (dev data)"],
    ["Ahoy Rotterdam", "Rotterdam", "Seeded (dev data)"],
    ["Brabanthallen Den Bosch", "'s-Hertogenbosch", "Seeded (dev data)"],
    ["Greenpark Almere", "Almere", "Seeded (dev data)"],
    ["Additional venues", "TBD", "To be scraped"],
], col_widths=[6 * cm, 4 * cm, 6.5 * cm]))
story.append(gap())

# ── 6. Next Steps ─────────────────────────────────────────────────────────────
story.append(h1("6. Next Steps"))
story.append(rule())

story.append(schema_table([
    ["#", "Task", "Priority"],
    ["1", "Wait for Canton Fair migration to complete (step 2+3)", "Now"],
    ["2", "Replace Canton Fair categories with Dutch construction categories", "High"],
    ["3", "Scrape Dutch trade fair event data (dates, venues, descriptions)", "High"],
    ["4", "Scrape Dutch exhibitor list from fair websites", "High"],
    ["5", "Replace dev seed trade shows with real scraped events", "High"],
    ["6", "Add exhibitor logos (logo_url)", "Medium"],
    ["7", "Adopt seminars / floor_maps tables for sessions & maps", "Low"],
    ["8", "Add users table for visitor accounts", "Low"],
], col_widths=[1 * cm, 13 * cm, 2.5 * cm]))

story.append(gap(30))
story.append(Paragraph("— End of Report —", subtitle_style))

# ── build ──────────────────────────────────────────────────────────────────────
doc.build(story)
print(f"Report generated: {OUTPUT}")
