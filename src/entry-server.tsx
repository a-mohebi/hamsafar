import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'

export { siteContent } from './content/site'
export { guides, guidePath, guidesHubMeta } from './content/guides'

// در زمان بیلد صدا زده می‌شود تا کل محتوای صفحه داخل index.html قرار بگیرد (برای سئو و نمایش سریع‌تر).
export function render(path = '/') {
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  )
}
