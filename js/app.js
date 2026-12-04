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

function renderizarTareas() {
    listaTareas.textContent = ''; // limpia la lista para que no se duplique al redibujar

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

        const botonCompletar = document.createElement('button');
        botonCompletar.type = 'button';
        botonCompletar.classList.add('boton-completar');
        botonCompletar.textContent = tarea.completada ? 'Desmarcar' : 'Completar';
        botonCompletar.addEventListener('click', function () {
            tarea.completada = !tarea.completada; // alterna entre completada y pendiente
            renderizarTareas();
            actualizarResumen();
        });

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

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault(); // evita que la página se recargue al enviar el formulario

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

renderizarTareas();
actualizarResumen();