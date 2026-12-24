import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'

export { siteContent } from './content/site'

// در زمان بیلد صدا زده می‌شود تا کل محتوای صفحه داخل index.html قرار بگیرد (برای سئو و نمایش سریع‌تر).
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
