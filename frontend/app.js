const inputNombre  = document.getElementById('inputNombre');
const inputFecha   = document.getElementById('inputFecha');
const btnBuscar    = document.getElementById('btnBuscar');
const btnLimpiar   = document.getElementById('btnLimpiar');
const tabla        = document.getElementById('tabla');
const cuerpoTabla  = document.getElementById('cuerpoTabla');
const mensaje      = document.getElementById('mensaje');

// Poner fecha de hoy por defecto
inputFecha.value = new Date().toISOString().split('T')[0];

// Eventos
btnBuscar.addEventListener('click', buscar);
btnLimpiar.addEventListener('click', limpiar);
inputNombre.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') buscar();
});

// Cargar datos al abrir la página
buscar();

async function buscar() {
    const nombre = inputNombre.value.trim();
    const fecha  = inputFecha.value;

    const params = new URLSearchParams({ fecha });
    if (nombre) params.append('nombre', nombre);

    mensaje.textContent = 'Cargando...';
    tabla.style.display = 'none';

    try {
        const resp = await fetch('/api/asistencia?' + params);
        const json = await resp.json();

        if (!json.success) throw new Error(json.error);

        mostrarTabla(json.data);

    } catch (err) {
        mensaje.textContent = 'Error al cargar datos: ' + err.message;
    }
}

function mostrarTabla(datos) {
    cuerpoTabla.innerHTML = '';

    if (datos.length === 0) {
        mensaje.textContent = 'No se encontraron registros.';
        tabla.style.display = 'none';
        return;
    }

    datos.forEach(function(fila) {
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<td>' + fila.id + '</td>' +
            '<td>' + fila.nombre + '</td>' +
            '<td>' + (fila.hora_entrada || '—') + '</td>' +
            '<td class="' + (fila.retardo_label === 'Sí' ? 'si' : 'no') + '">' + fila.retardo_label + '</td>';
        cuerpoTabla.appendChild(tr);
    });

    mensaje.style.display = 'none';
    tabla.style.display = 'table';
}

function limpiar() {
    inputNombre.value = '';
    inputFecha.value  = new Date().toISOString().split('T')[0];
    cuerpoTabla.innerHTML = '';
    tabla.style.display   = 'none';
    mensaje.style.display = 'block';
    mensaje.textContent   = 'Realiza una búsqueda para ver resultados.';
}