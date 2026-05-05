import { promises as fs } from 'fs'
import path from 'path'

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, email, message } = req.body || {}
    const entry = { id: Date.now(), name, email, message, date: new Date().toISOString() }
    const dir = path.join(process.cwd(), 'data')
    await fs.mkdir(dir, { recursive: true })
    const file = path.join(dir, 'contacts.json')
    let data = []
    try {
      const content = await fs.readFile(file, 'utf8')
      data = JSON.parse(content)
    } catch (e) {
      data = []
    }
    data.push(entry)
    await fs.writeFile(file, JSON.stringify(data, null, 2))
    res.status(200).json({ ok: true, count: data.length })
  } else {
    res.setHeader('Allow', ['POST'])
    res.status(405).end('Method Not Allowed')
  }
}
