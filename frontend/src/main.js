import './assets/main.css' //importa hojas de estilo

import { createApp } from 'vue' //para inicializar Vue
import App from './App.vue'// para invocar al componente Vue

createApp(App).mount('#app') //cargar el div ("app") -> invocando a ese index va a ejecutar
