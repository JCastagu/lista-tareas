const formulario = document.querySelector('#formulario');
const entradaTarea = document.querySelector('#entrada-tarea');
const mensajeError = document.querySelector('#mensaje-error');
const listaTareas = document.querySelector('#lista-tareas');
const contadores = document.querySelector('#contadores');
const barraProgreso = document.querySelector('#barra-progreso');
const porcentaje = document.querySelector('#porcentaje');

let tareas = [];

function actualizarResumen() {
    const total = tareas.length;
    const completadas = tareas.filter((tarea) => tarea.completada).length;
    const pendientes = total - completadas;
    const valorPorcentaje = total === 0 ? 0 : (completadas / total) * 100;

    contadores.textContent = `Total: ${total} | Completadas: ${completadas} | Pendientes: ${pendientes}`;
    barraProgreso.style.width = `${valorPorcentaje}%`;
    porcentaje.textContent = `${valorPorcentaje}% completado`;
}