import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'

// Al construir la web, crea una página por idioma (/en/, /fr/...) ya traducida,
// para que Google pueda guardar cada una. Los textos salen de public/idiomas.js.
const WEB = 'https://www.fttradesolutions.com'
const paginasPorIdioma = () => {
  let salida
  return {
    name: 'paginas-por-idioma',
    apply: 'build',
    configResolved(c) { salida = path.resolve(c.root, c.build.outDir) },
    closeBundle() {
      const archivo = path.join(salida, 'index.html')
      if (!fs.existsSync(archivo)) return
      const base = fs.readFileSync(archivo, 'utf8')
      const caja = {}
      caja.window = caja
      vm.runInNewContext(fs.readFileSync(path.join(salida, 'idiomas.js'), 'utf8'), caja)
      const marca = /<(\w+)([^>]*\sdata-t="(\w+)"[^>]*)>([\s\S]*?)<\/\1>/g
      const es = {}
      for (const m of base.matchAll(marca)) es[m[3]] = m[4]
      const pon = (s, de, a) => {
        if (!de.test(s)) throw new Error('No encuentro en index.html: ' + de)
        return s.replace(de, () => a)
      }
      for (const [l, t] of Object.entries(caja.TXT)) {
        const d = { ...t, c1: t.cta2, c2: t.cta1 }
        for (const n of [3, 4, 5, 6, 7]) d['g' + n] = t[`s${n - 3}a`]
        let s = base.replace(marca, (_, e, at, k) => {
          if (d[k] === undefined) throw new Error(`Falta el texto "${k}" en ${l}`)
          return `<${e}${at}>${d[k]}</${e}>`
        })
        s = pon(s, /<html lang="es">/, `<html lang="${l}"${l === 'ar' ? ' dir="rtl"' : ''}>`)
        s = pon(s, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${WEB}/${l}/">`)
        s = pon(s, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${WEB}/${l}/">`)
        s = pon(s, /<meta name="description"[^>]*>/, `<meta name="description" content="${d.h1p.replace(/"/g, '&quot;')}">`)
        s = pon(s, /<script[^>]*src="\/idiomas\.js"/, `<script>window.TXT_ES=${JSON.stringify(es).replace(/</g, '\\u003c')}</script>\n<script src="/idiomas.js"`)
        fs.mkdirSync(path.join(salida, l), { recursive: true })
        fs.writeFileSync(path.join(salida, l, 'index.html'), s)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), paginasPorIdioma()]
})
