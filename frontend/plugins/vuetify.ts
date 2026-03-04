// import { createVuetify } from 'vuetify'
// import * as components from 'vuetify/components'
// import * as directives from 'vuetify/directives'

// export default defineNuxtPlugin((nuxtApp) => {
//   const vuetify = createVuetify({ components, directives })
//   nuxtApp.vueApp.use(vuetify)
// })

// plugins/vuetify.ts
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { md3 } from 'vuetify/blueprints'

const light = {
  dark: false,
  colors: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    primary: '#2563eb',
    secondary: '#64748b',
    error: '#dc2626',
    info: '#0ea5e9',
    success: '#16a34a',
    warning: '#eab308',
  },
}
const dark = {
  dark: true,
  colors: {
    background: '#020617',
    surface: '#0f172a',
    primary: '#38bdf8',
    secondary: '#818cf8',
    error: '#f97373',
    info: '#38bdf8',
    success: '#22c55e',
    warning: '#eab308',
  },
}

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    blueprint: md3,
    icons: { defaultSet: 'mdi', aliases, sets: { mdi } },
    theme: {
      defaultTheme: 'dark',     // 👈 ใช้ธีมมืดเป็นค่าเริ่มต้น
      themes: { light, dark },
    },
  })
  nuxtApp.vueApp.use(vuetify)
})
