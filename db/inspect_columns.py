import os
import psycopg2
from dotenv import load_dotenv

load_dotenv()

db_url = os.getenv("TEST_URL", "").strip()
if not db_url:
    raise ValueError("TEST_URL not found in .env")

conn = psycopg2.connect(db_url)
cur = conn.cursor()

cur.execute("""
    SELECT table_name, column_name
    FROM information_schema.columns
    WHERE table_schema = 'public'
    ORDER BY table_name, ordinal_position;
""")

for table_name, column_name in cur.fetchall():
    print(f"{table_name}.{column_name}")

cur.close()
conn.close()
