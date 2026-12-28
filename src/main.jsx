import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import './styles/tokens.css'
import './styles/base.css'
import App from './App'

const container = document.getElementById('root')

// Prerendered pages carry static copies of the head tags; React manages them from here on.
document.querySelectorAll('head [data-ssr]').forEach((el) => el.remove())

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Hydrate only markup that was prerendered for this exact route. A host may answer an
// unknown path with another page's HTML (SPA fallback); in that case render fresh.
const normalise = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p)
const prerenderedFor = container.dataset.route
if (container.firstElementChild && prerenderedFor && normalise(prerenderedFor) === normalise(location.pathname)) {
  hydrateRoot(container, app)
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
