import { createApp } from 'vue'
import { createPinia } from 'pinia'

// Self-hosted variable typefaces for Swiss Typographic Release Index
import '@fontsource-variable/archivo'
import '@fontsource-variable/hanken-grotesk'
import '@fontsource-variable/jetbrains-mono'

import App from './App.vue'
import router from './router'
import './assets/css/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
