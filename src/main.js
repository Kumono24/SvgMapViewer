// main.js - Vue 3 应用入口
import { createApp } from 'vue';
import App from './App.vue';

// createApp 是 Vue 3 的全局 API，用于创建应用实例
const app = createApp(App);

// 挂载到 index.html 的 #app 元素
app.mount('#app');
