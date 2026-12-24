import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// کد همچنان با API ری‌اکت نوشته می‌شود، اما در زمان بیلد و اجرا با Preact سازگار (compat) جایگزین می‌شود
// تا حجم جاوااسکریپت ارسالی به مرورگر حدود ۴۰ کیلوبایت کمتر شود.
export default defineConfig({
  plugins: [react()],
  ssr: {
    // lucide-react هم در بیلد سرور باید از همین aliasها استفاده کند، نه React نصب‌شده در node_modules
    noExternal: ['lucide-react'],
  },
  resolve: {
    alias: [
      { find: /^react-dom\/server$/, replacement: 'preact-render-to-string' },
      { find: /^react-dom\/client$/, replacement: 'preact/compat/client' },
      { find: /^react-dom$/, replacement: 'preact/compat' },
      { find: /^react\/jsx-runtime$/, replacement: 'preact/jsx-runtime' },
      { find: /^react\/jsx-dev-runtime$/, replacement: 'preact/jsx-dev-runtime' },
      { find: /^react$/, replacement: 'preact/compat' },
    ],
  },
})
