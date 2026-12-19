import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/hanken-grotesk'
import './styles.css'
import { App } from './App'
import { ResumeSheet } from './views/Resume'

// "?print" shows the bare resume; scripts/build-resume.mjs turns it into the PDF.
const printing = new URLSearchParams(location.search).has('print')

createRoot(document.getElementById('root')!).render(
  <StrictMode>{printing ? <ResumeSheet /> : <App />}</StrictMode>,
)
