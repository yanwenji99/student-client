// main.js
import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import axios from 'axios'

const app = createApp(App)
app.use(ElementPlus)
// 配置axios默认地址
axios.defaults.baseURL = 'http://localhost:3000/api'
app.config.globalProperties.$axios = axios // 全局挂载axios
app.mount('#app')