import { createApp } from "vue";
import App from "./App.vue";
import { setupRouter } from "./router";
import Toast from "vue-toastification";
import { setupStore } from "./store";
import "./index.css";
import "vue-toastification/dist/index.css";

function setup() {

  const app = createApp(App);

  setupRouter(app)

  const options = {
    draggable: false,
  };

  app.use(Toast, options);
  setupStore(app);

  app.mount("#app");
}

setup();
