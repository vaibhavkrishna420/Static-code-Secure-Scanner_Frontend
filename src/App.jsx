import React, { useState } from 'react'
import './app.css'
import CodeScanner from './components/CodeScanner.jsx'
import FileUpload from './components/FileUpload.jsx'
import ResultsTable from './components/ResultsTable.jsx'
import { scanText, scanZip } from './components/api.js'

export default function App(){
  const [result, setResult] = useState(null)

  const onScanText = async (language, code, filename) => {
    const res = await scanText(language, code, filename)
    setResult(res)
  }

  const onUploadZip = async (file) => {
    const res = await scanZip(file)
    setResult(res)
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🔍 Secure Code Scanner</h1>
      </div>

      <div className="card">
        <CodeScanner onScan={onScanText} />
      </div>

      <div className="card">
        <FileUpload onUpload={onUploadZip} />
      </div>

      {result && (
        <div className="card">
          <h3>Results</h3>
          <p><b>Files scanned:</b> {result.filesScanned} &nbsp; | &nbsp; <b>Total issues:</b> {result.totalIssues}</p>
          <ResultsTable issues={result.issues || []} />
        </div>
      )}
    </div>
  )
}
