import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import '../styles/base.css'

const app = createApp(App)
app.use(router)
router.isReady().then(() => app.mount('#app')).catch(error => {
  console.error('Application initialization failed', error)
  const host = document.querySelector('#app')
  if (host) host.textContent = '无法启动应用，请重新加载。 / Unable to start the app. Reload the page.'
})
