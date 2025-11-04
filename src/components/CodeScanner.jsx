import React, { useState } from 'react'

const SAMPLE = {
  JAVA: `import java.security.MessageDigest;
class Demo { 
  void x(String cmd, java.sql.Connection c, String user){
    Runtime.getRuntime().exec(cmd); // BAD
    java.security.MessageDigest.getInstance("MD5"); // BAD
    java.sql.Statement st = c.createStatement();
    st.executeQuery("select * from users where name='" + user + "'"); // BAD
  }
}`,
  PYTHON: `import subprocess, requests, pickle, yaml, hashlib, os
subprocess.run("ls " + input(), shell=True)  # BAD
eval("1+1")  # BAD
requests.get("https://example.com", verify=False)  # BAD
pickle.loads(b"data")  # BAD
yaml.load("a: 1")  # BAD
hashlib.md5(b"x").hexdigest()  # BAD
os.system("cat " + input())  # BAD`,
  C: `#include <stdio.h>
#include <string.h>
int main(){ char b[10]; gets(b); printf("%s", b); } // BAD`,
  CPP: `#include <cstdio>
#include <cstring>
int main(){ char b[10]; strcpy(b, "hello"); sprintf(b, "%s", "x"); system("ls"); } // BAD`
}

export default function CodeScanner({ onScan }){
  const [language, setLanguage] = useState('JAVA')
  const [code, setCode] = useState(SAMPLE.JAVA)
  const [filename, setFilename] = useState('snippet.java')

  const changeLang = (lang) => {
    setLanguage(lang)
    setFilename(lang === 'JAVA' ? 'snippet.java' : lang === 'PYTHON' ? 'snippet.py' : (lang === 'C' ? 'main.c' : 'main.cpp'))
    setCode(SAMPLE[lang])
  }

  return (
    <div>
      <h3>Paste code</h3>
      <div className="row">
        <div className="col">
          <label>Language</label>
          <select className="select" value={language} onChange={e => changeLang(e.target.value)}>
            <option>JAVA</option>
            <option>PYTHON</option>
            <option>C</option>
            <option>CPP</option>
          </select>
        </div>
        <div className="col">
          <label>Filename (optional)</label>
          <input className="input" value={filename} onChange={e=>setFilename(e.target.value)} />
        </div>
        <div className="col" style={{alignSelf:'end'}}>
          <button className="btn" onClick={()=>onScan(language, code, filename)}>Scan</button>
        </div>
      </div>
      <div style={{marginTop:12}}>
        <textarea className="textarea" rows="12" value={code} onChange={e=>setCode(e.target.value)} placeholder="Paste your source code here..."></textarea>
      </div>
    </div>
  )
}
