import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const dataFile = path.join(process.cwd(), 'data', 'market.json')

async function ensureDataFile() {
  try {
    await fs.access(dataFile)
  } catch {
    await fs.mkdir(path.dirname(dataFile), { recursive: true })
    await fs.writeFile(dataFile, JSON.stringify({ items: [] }, null, 2), 'utf8')
  }
}

export async function GET() {
  await ensureDataFile()
  const buf = await fs.readFile(dataFile, 'utf8')
  return NextResponse.json(JSON.parse(buf))
}

export async function POST(req: NextRequest) {
  await ensureDataFile()
  const body = await req.json()
  const buf = await fs.readFile(dataFile, 'utf8')
  const data = JSON.parse(buf)
  const id = String(Date.now())
  data.items.unshift({ id, ...body })
  await fs.writeFile(dataFile, JSON.stringify(data, null, 2), 'utf8')
  return NextResponse.json({ ok: true, id })
}
