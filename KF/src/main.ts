import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
const app = createApp(App)
import './assets/main.css'
import 'vant/lib/index.css'
import './mock'
import { Field, CellGroup, Button, Form } from 'vant';
app.use(Field);
app.use(CellGroup);
app.use(Button);
app.use(Form);
app.use(router)
app.mount('#app')