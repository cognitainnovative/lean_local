import { Client } from 'pg'
import * as fs from 'fs'

async function main() {
  const envFile = fs.readFileSync('.env', 'utf8')
  const dbUrl = envFile.match(/^DATABASE_URL=(.+)$/m)?.[1]?.trim()
  if (!dbUrl) { console.error('DATABASE_URL not found in .env'); process.exit(1) }

  const c = new Client({ connectionString: dbUrl })
  await c.connect()

  const { rows: tables } = await c.query(`
    SELECT table_name FROM information_schema.tables
    WHERE table_schema = 'public' ORDER BY table_name
  `)
  console.log('=== TABLES ===')
  console.log(tables.map((r: any) => r.table_name).join('\n'))

  const checkCols = async (table: string, cols: string[]) => {
    const { rows } = await c.query(`
      SELECT column_name FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = $1
    `, [table])
    const existing = rows.map((r: any) => r.column_name)
    const missing = cols.filter(col => !existing.includes(col))
    console.log(`\n${table}: ${missing.length ? 'MISSING: ' + missing.join(', ') : 'all cols present'}`)
  }

  await checkCols('exhibitors', ['slug'])
  await checkCols('categories', ['slug', 'icon', 'description'])

  const tableNames = tables.map((r: any) => r.table_name)
  console.log('\n=== NEW TABLES NEEDED ===')
  for (const t of ['venues', 'trade_shows']) {
    console.log(`${t}: ${tableNames.includes(t) ? 'EXISTS' : 'MISSING'}`)
  }

  await c.end()
}

main().catch(e => { console.error(e); process.exit(1) })
