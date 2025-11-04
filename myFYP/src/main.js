import './assets/main.css'

import { createApp } from 'vue'
import {createBootstrap} from 'bootstrap-vue-next'
import App from './App.vue'
import router from './router'
import Oruga from '@oruga-ui/oruga-next';
import VueApexCharts from "vue3-apexcharts";
import { bootstrapConfig } from '@oruga-ui/theme-bootstrap';

import '@oruga-ui/theme-bootstrap/dist/bootstrap.css';
import '@mdi/font/css/materialdesignicons.min.css';
import 'bootstrap';
import 'bootstrap/dist/js/bootstrap.js';
import 'bootstrap/dist/css/bootstrap.css';
// import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-vue-next/dist/bootstrap-vue-next.css';
const app = createApp(App)
app.use(createBootstrap({components: true, directives: true}))
app.use(router).use(Oruga, bootstrapConfig)
app.use(router).use(Oruga, bootstrapConfig).use(VueApexCharts)
app.component('apexchart', VueApexCharts);
app.mount('#app')
