import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import handlebars from 'vite-plugin-handlebars'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: '/',
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, 'src/partials'),
    }),
  ],
  build: {
    rollupOptions: {
      input: {
        main: './index.html',
        kursove: './kursove.html',
        tsenorazpis: './tsenorazpis.html',
        maturi: './maturi.html',
        uchiteli: './uchiteli.html',
        kontakti: './kontakti.html',
        // Predmeti pages
        matematika: './predmeti/matematika.html',
        bel: './predmeti/bel.html',
        fizika: './predmeti/fizika.html',
        himia: './predmeti/himia.html',
        angliiski: './predmeti/angliiski.html',
        nemski: './predmeti/nemski.html',
        ispanski: './predmeti/ispanski.html',
        'foreign-languages': './predmeti/foreign-languages.html',
        
        'math-4': './predmeti/math-4.html',
        'math-6': './predmeti/math-6.html',
        'math-nvo': './predmeti/nvo_kursove.html',
        'sastez-math': './predmeti/sastez-math.html',
        'su-math': './predmeti/su-math.html',
        grupi: './predmeti/grupi.html'
      }
    }
  }
})