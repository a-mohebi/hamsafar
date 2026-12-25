import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/fonts.css'
import './index.css'
import { App } from './App'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
)

// در بیلد نهایی HTML از قبل رندر شده است و فقط hydrate می‌شود؛ در حالت توسعه رندر عادی انجام می‌شود.
if (container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
