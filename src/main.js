// import './assets/main.css'
import 'vue3-toastify/dist/index.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import {
  faClipboardList,
  faChartLine,
  faBriefcase,
  faGauge,
  faChalkboardTeacher,
  faUserShield,
  faSignOutAlt,
  faHouse,
  faQrcode,
  faBarcode,
} from '@fortawesome/free-solid-svg-icons'

library.add(
  faUser,
  faClipboardList,
  faChartLine,
  faBriefcase,
  faGauge,
  faChalkboardTeacher,
  faUserShield,
  faSignOutAlt,
  faHouse,
  faQrcode,
  faBarcode,
)

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(router)
app.component('font-awesome-icon', FontAwesomeIcon)
app.use(pinia)

app.mount('#app')
