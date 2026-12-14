import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Portfolio from './src/Portfolio'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'static-portfolio',
      transformIndexHtml(html) {
        const page = renderToStaticMarkup(createElement(Portfolio, { offline: true }))
        return html.replace('<div id="root"></div>', () => `<div id="root">${page}</div>`)
      },
    },
  ],
})
