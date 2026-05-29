import { createSSRApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import './assets/styles/base.less';

export function createApp() {
  const app = createSSRApp(App);
  app.use(createPinia());
  return { app };
}
