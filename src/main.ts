import './style.css';
import { GameApp } from './ui/appUI';

const appRoot = document.getElementById('app');
if (appRoot) {
  new GameApp(appRoot);
}
