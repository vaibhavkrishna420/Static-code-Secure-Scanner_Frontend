import React, { useMemo, useState } from 'react'

export default function ResultsTable({ issues }){
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    if(!query) return issues
    return issues.filter(i => 
      i.filePath?.toLowerCase().includes(query.toLowerCase()) ||
      i.ruleId?.toLowerCase().includes(query.toLowerCase()) ||
      i.message?.toLowerCase().includes(query.toLowerCase())
    )
  }, [issues, query])

  return (
    <div>
      <div className="row" style={{marginBottom:8}}>
        <input className="input" placeholder="Filter by file, rule, message..." value={query} onChange={e=>setQuery(e.target.value)} />
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Severity</th>
            <th>Rule</th>
            <th>CWE</th>
            <th>File</th>
            <th>Line</th>
            <th>Snippet</th>
            <th>Message</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((i, idx) => (
            <tr key={idx}>
              <td><span className={"badge " + i.severity}>{i.severity}</span></td>
              <td>{i.ruleId}</td>
              <td>{i.cwe}</td>
              <td>{i.filePath}</td>
              <td>{i.line}</td>
              <td><code>{i.snippet}</code></td>
              <td>{i.message}</td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr><td colSpan="7">No issues found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
