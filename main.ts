// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { createApp } from 'vue/dist/vue.esm-bundler';
import App from '@/app/App.vue';
import router from '@/app/router';
import { RegisterIcons } from '@/utils/common/icons/RegisterIcons';

RegisterIcons.register();

const app = createApp(App);

app.use(router);
app.mount('#app');
