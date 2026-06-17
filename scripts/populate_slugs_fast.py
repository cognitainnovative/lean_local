"""
Fast slug backfill for exhibitors and categories.
Generates all slugs in memory, writes in batches of 500.

Install deps once:
    pip install psycopg2-binary python-dotenv

Run:
    python scripts/populate_slugs_fast.py
"""

import re
import os
import sys
from pathlib import Path

try:
    import psycopg2
except ImportError:
    sys.exit("Missing psycopg2. Run:  pip install psycopg2-binary")

try:
    from dotenv import load_dotenv
    load_dotenv(Path(__file__).parent.parent / ".env")
except ImportError:
    sys.exit("Missing python-dotenv. Run:  pip install python-dotenv")

DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    sys.exit("DATABASE_URL not found in .env")


def slugify(text: str) -> str:
    text = text.lower()
    text = re.sub(r"[^\w\s-]", "", text)
    text = text.strip()
    text = re.sub(r"[\s_]+", "-", text)
    text = re.sub(r"-+", "-", text)
    text = text.strip("-")
    return text[:80] or "item"


def build_unique_slugs(rows: list[tuple], existing: set[str]) -> list[tuple]:
    seen = set(existing)
    result = []
    for row_id, name in rows:
        base = slugify(name or str(row_id))
        candidate = base
        counter = 2
        while candidate in seen:
            candidate = f"{base}-{counter}"
            counter += 1
        seen.add(candidate)
        result.append((row_id, candidate))
    return result


def patch_table(cur, table: str, label: str):
    # 1. Rows that still need a slug
    cur.execute(f"SELECT id, name FROM {table} WHERE slug IS NULL ORDER BY id")
    missing = cur.fetchall()
    print(f"[{label}] {len(missing)} rows need a slug")
    if not missing:
        return

    # 2. Existing slugs to avoid collisions
    cur.execute(f"SELECT slug FROM {table} WHERE slug IS NOT NULL")
    existing = {r[0] for r in cur.fetchall()}

    # 3. Generate all slugs in memory
    updates = build_unique_slugs(missing, existing)

    # 4. Batch update — 500 rows per query
    BATCH = 500
    done = 0
    for i in range(0, len(updates), BATCH):
        batch = updates[i : i + BATCH]
        values = ",".join(cur.mogrify("(%s::int,%s)", row).decode() for row in batch)
        cur.execute(f"""
            UPDATE {table} SET slug = v.slug
            FROM (VALUES {values}) AS v(id, slug)
            WHERE {table}.id = v.id AND {table}.slug IS NULL
        """)
        done += len(batch)
        print(f"  {done}/{len(updates)}", end="\r", flush=True)

    print(f"\n  ✓ {done} slugs written to {table}")


def main():
    conn = psycopg2.connect(DATABASE_URL)
    conn.autocommit = False
    cur = conn.cursor()
    print("Connected.\n")

    try:
        patch_table(cur, "categories", "categories")
        patch_table(cur, "exhibitors", "exhibitors")
        conn.commit()
        print("\nDone.")
    except Exception as e:
        conn.rollback()
        print(f"\nFailed — rolled back: {e}")
        sys.exit(1)
    finally:
        cur.close()
        conn.close()


if __name__ == "__main__":
    main()
