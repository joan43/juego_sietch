import { ControladorSimulacion } from './appController.js';

const root = document.querySelector('#app');
if (!root) throw new Error('No se encontró el contenedor principal de la aplicación.');

new ControladorSimulacion(root);
