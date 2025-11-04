const API_BASE = 'http://localhost:8080/api'

export async function scanText(language, code, filename){
  const res = await fetch(`${API_BASE}/scan/text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ language, code, filename })
  })
  if(!res.ok) throw new Error('Scan failed')
  return res.json()
}

export async function scanZip(file){
  const fd = new FormData()
  fd.append('file', file)
  const res = await fetch(`${API_BASE}/scan/upload`, {
    method: 'POST',
    body: fd
  })
  if(!res.ok) throw new Error('Upload scan failed')
  return res.json()
}
