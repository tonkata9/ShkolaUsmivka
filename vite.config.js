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
        main: resolve(__dirname, 'index.html'),
        kursove: resolve(__dirname, 'kursove.html'),
        tsenorazpis: resolve(__dirname, 'tsenorazpis.html'),
        maturi: resolve(__dirname, 'maturi.html'),
        uchiteli: resolve(__dirname, 'uchiteli.html'),
        kontakti: resolve(__dirname, 'kontakti.html'),

        // Predmeti pages
        '4-klas-nvo': resolve(__dirname, 'predmeti/4_klas_nvo.html'),
        '5-klas-bel-mat': resolve(__dirname, 'predmeti/5_klas_bel_mat.html'),
        '6-klas-bel-mat': resolve(__dirname, 'predmeti/6_klas_bel_mat.html'),
        angliiski: resolve(__dirname, 'predmeti/angliiski.html'),
        bel: resolve(__dirname, 'predmeti/bel.html'),
        'foreign-languages': resolve(__dirname, 'predmeti/foreign-languages.html'),
        'group-courses': resolve(__dirname, 'predmeti/group_courses.html'),
        grupi: resolve(__dirname, 'predmeti/grupi.html'),
        himia: resolve(__dirname, 'predmeti/himia.html'),
        'individual-courses': resolve(__dirname, 'predmeti/individual_courses.html'),
        ispanski: resolve(__dirname, 'predmeti/ispanski.html'),
        matematika: resolve(__dirname, 'predmeti/matematika.html'),
        'math-4': resolve(__dirname, 'predmeti/math-4.html'),
        'math-6': resolve(__dirname, 'predmeti/math-6.html'),
        nemski: resolve(__dirname, 'predmeti/nemski.html'),
        'math-nvo': resolve(__dirname, 'predmeti/nvo_kursove.html'),
        'sastez-math': resolve(__dirname, 'predmeti/sastez-math.html'),
        'su-math': resolve(__dirname, 'predmeti/su-math.html'),
      },
    },
  },
})