import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPluginPersistedState from "pinia-plugin-persistedstate";
import App from "./App.vue";
import "./styles/mug.scss";
import "./style.scss";
import { useBeverageStore } from "./stores/beverageStore";


//create Pinia
const pinia = createPinia();

//keep the existing Pinia plugin installed.
//the beverage store itself no longer uses persist: true.
pinia.use(piniaPluginPersistedState);

//create Vue application
const app = createApp(App);

//install Pinia
app.use(pinia);

//initialize Firestore before rendering
async function startApp() {
  const beverageStore = useBeverageStore();
  await beverageStore.init();
  app.mount("#app");
}

startApp();
