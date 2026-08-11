import { useState } from 'react'
import './App.css'

function App() {
  const [verified, setVerified] = useState(false)

  return (
    <main>
      <section aria-labelledby="page-title">
        <p className="status"><span aria-hidden="true" /> EzDeploy smoke test</p>
        <h1 id="page-title">React is ready.</h1>
        <p className="summary">
          This minimal Vite project exists to verify static React deployments from GitHub.
        </p>

        <dl>
          <div><dt>Build command</dt><dd>npm run build</dd></div>
          <div><dt>Output</dt><dd>dist</dd></div>
          <div><dt>Runtime</dt><dd>Static files</dd></div>
        </dl>

        <button type="button" onClick={() => setVerified(true)} disabled={verified}>
          {verified ? 'Interaction verified' : 'Test React interaction'}
        </button>
        <p className="result" aria-live="polite">
          {verified ? 'React is responding in the browser.' : 'Use the button to verify client-side JavaScript.'}
        </p>
      </section>
    </main>
  )
}

export default App
