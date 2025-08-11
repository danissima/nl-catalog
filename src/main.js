import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/css/index.css'
import clickOutside from './directives/clickOutside'

const app = createApp(App)

app.use(router)

app.directive('click-outside', clickOutside)

app.mount('#app')
