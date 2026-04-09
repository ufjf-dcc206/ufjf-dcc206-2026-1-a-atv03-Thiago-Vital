import './style.css'
import { setupRootApp } from './setupRootApp.js'

const app = document.querySelector("#app");
iniciaLista();
document.querySelector('#app').append(setupRootApp());
setupEvents(app);
