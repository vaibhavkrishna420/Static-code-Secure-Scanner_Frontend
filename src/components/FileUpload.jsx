import React, { useState } from 'react'

export default function FileUpload({ onUpload }){
  const [file, setFile] = useState(null)

  const submit = () => {
    if(file) onUpload(file)
  }

  return (
    <div>
      <h3>Scan a project (ZIP)</h3>
      <p>Upload a .zip of your source code (Java, Python, C, C++). We'll detect files by extension.</p>
      <div className="row">
        <input className="input" type="file" accept=".zip" onChange={e=>setFile(e.target.files?.[0])} />
        <button className="btn secondary" onClick={submit}>Upload & Scan</button>
      </div>
    </div>
  )
}
