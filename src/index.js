import './styles/globals.css';
import App from './app.js';

// ждём пока загрузится DOM
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('app');
  if (root) {
    App(root); // собираем всё приложение (header, slider, categories, books)
  } else {
    console.error('❌ Не найден элемент #app в index.html');
  }
});
