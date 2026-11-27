import './styles/main.css';
import { SimurgApp } from './app.js';

document.addEventListener('DOMContentLoaded', () => {
  const mountNode = document.getElementById('app');
  if (mountNode) {
    const app = new SimurgApp(mountNode);
    app.init();
  }
});
