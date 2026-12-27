import { defineConfig, transformWithOxc } from 'vite'
import react from '@vitejs/plugin-react'

// The source files use JSX inside .js files, so compile them as JSX.
const jsxInJs = {
  name: 'jsx-in-js',
  enforce: 'pre',
  transform(code, id) {
    if (/\/src\/.*\.js$/.test(id)) {
      return transformWithOxc(code, id, { lang: 'jsx', jsx: { runtime: 'automatic' } })
    }
  },
}

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the build under /<repo-name>/.
  base: command === 'build' ? '/My-Reads/' : '/',
  plugins: [jsxInJs, react()],
  build: { outDir: 'build' },
  server: { port: 3000 },
  optimizeDeps: { rolldownOptions: { moduleTypes: { '.js': 'jsx' } } },
  test: { environment: 'jsdom', globals: true },
}))
