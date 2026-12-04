// Elementos del HTML que vamos a manipular
const formulario = document.querySelector('#formulario');
const entradaTarea = document.querySelector('#entrada-tarea');
const mensajeError = document.querySelector('#mensaje-error');
const listaTareas = document.querySelector('#lista-tareas');
const contadores = document.querySelector('#contadores');
const barraProgreso = document.querySelector('#barra-progreso');
const porcentaje = document.querySelector('#porcentaje');

// Arreglo donde se guardan las tareas
let tareas = [];

// Calcula totales y actualiza texto y barra de progreso
function actualizarResumen() {
    const total = tareas.length;
    const completadas = tareas.filter((tarea) => tarea.completada).length;
    const pendientes = total - completadas;
    const valorPorcentaje = total === 0 ? 0 : (completadas / total) * 100;

    contadores.textContent = `Total: ${total} | Completadas: ${completadas} | Pendientes: ${pendientes}`;
    barraProgreso.style.width = `${valorPorcentaje}%`;
    porcentaje.textContent = `${valorPorcentaje}% completado`;
}

// Dibuja la lista de tareas y crea botones de completar y eliminar
function renderizarTareas() {
    listaTareas.textContent = '';

    if (tareas.length === 0) {
        const vacio = document.createElement('li');
        vacio.classList.add('tarea');
        vacio.textContent = 'No hay tareas registradas';
        listaTareas.appendChild(vacio);
        return;
    }

    for (let i = 0; i < tareas.length; i++) {
        const tarea = tareas[i];

        const item = document.createElement('li');
        item.classList.add('tarea');
        if (tarea.completada) {
            item.classList.add('completada');
        }

        const texto = document.createElement('span');
        texto.classList.add('tarea-texto');
        texto.textContent = tarea.texto;

        const acciones = document.createElement('div');
        acciones.classList.add('tarea-acciones');

        // Marca o desmarca la tarea como completada
        const botonCompletar = document.createElement('button');
        botonCompletar.type = 'button';
        botonCompletar.classList.add('boton-completar');
        botonCompletar.textContent = tarea.completada ? 'Desmarcar' : 'Completar';
        botonCompletar.addEventListener('click', function () {
            tarea.completada = !tarea.completada;
            renderizarTareas();
            actualizarResumen();
        });

        // Borra la tarea de la lista
        const botonEliminar = document.createElement('button');
        botonEliminar.type = 'button';
        botonEliminar.classList.add('boton-eliminar');
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.addEventListener('click', function () {
            tareas.splice(i, 1);
            renderizarTareas();
            actualizarResumen();
        });

        acciones.appendChild(botonCompletar);
        acciones.appendChild(botonEliminar);

        item.appendChild(texto);
        item.appendChild(acciones);

        listaTareas.appendChild(item);
    }
}

// Valida el texto y agrega una nueva tarea al enviar el formulario
formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const textoLimpio = entradaTarea.value.trim();
    if (textoLimpio === '') {
        mensajeError.textContent = 'Escribe una tarea antes de agregar.';
        return;
    }

    mensajeError.textContent = '';
    tareas.push({
        texto: textoLimpio,
        completada: false
    });

    entradaTarea.value = '';
    entradaTarea.focus();

    renderizarTareas();
    actualizarResumen();
});

// Muestra la lista y el resumen inicial al cargar
renderizarTareas();
actualizarResumen();