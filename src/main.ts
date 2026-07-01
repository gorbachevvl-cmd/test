import { createApp } from 'vue'
import { vReveal } from '@/directives/reveal'
import App from './App.vue'
import '@/assets/styles/main.scss'

createApp(App)
  .directive('reveal', vReveal)
  .mount('#app')
