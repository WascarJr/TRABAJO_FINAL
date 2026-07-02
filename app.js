/**
 * Proyecto Final: Consumo de API Externa
 * Autor: [Tu Nombre]
 * Criterio 12: Código documentado e indentado.
 */

// Selección de elementos del DOM (Criterio 8)
const formulario = document.getElementById('formulario-busqueda');
const inputUsuario = document.getElementById('input-usuario');
const contenedorResultados = document.getElementById('contenedor-resultados');
const contenedorEstado = document.getElementById('contenedor-estado');

// API de ejemplo (Puedes sustituirla por la URL de la API elegida)
const API_URL = 'https://api.ejemplo.com/datos?search='; 

// Criterio 7: Implementa eventos mediante addEventListener
formulario.addEventListener('submit', (evento) => {
    evento.preventDefault(); // Evita la recarga de la página
    const termino = inputUsuario.value.trim();
    
    if (termino) {
        consultarAPI(termino);
    }
});

/**
 * Criterio 9: Consume datos desde una API externa.
 * Criterio 11: Implementa manejo básico de errores (Try/Catch).
 */
async function consultarAPI(busqueda) {
    try {
        mostrarEstado('Cargando información...', 'info');
        
        const respuesta = await fetch(`${API_URL}${busqueda}`);
        
        // Verificación manual de la respuesta HTTP
        if (!respuesta.ok) {
            throw new Error(`Error en el servidor: ${respuesta.status}`);
        }
        
        const datos = await respuesta.json();
        
        // Validar si la API devolvió un arreglo vacío o un error lógico
        if (!datos.resultados || datos.resultados.length === 0) {
            mostrarEstado('No se encontraron resultados para tu búsqueda.', 'alerta');
            contenedorResultados.innerHTML = '';
            return;
        }
        
        // Ocultar mensaje de carga y renderizar
        contenedorEstado.classList.add('oculto');
        renderizarTarjetas(datos.resultados);

    } catch (error) {
        console.error('Detalle del error:', error);
        mostrarEstado(`Ocurrió un problema: ${error.message}`, 'error');
        contenedorResultados.innerHTML = '';
    }
}

/**
 * Criterio 10: Muestra correctamente los datos obtenidos de la API.
 * Criterio 8: Manipula correctamente elementos del DOM.
 */
function renderizarTarjetas(elementos) {
    // Limpiar resultados anteriores
    contenedorResultados.innerHTML = '';

    elementos.forEach(item => {
        // Crear elemento contenedor para la tarjeta
        const tarjeta = document.createElement('article');
        tarjeta.className = 'tarjeta';

        // Estructura interna de la tarjeta
        tarjeta.innerHTML = `
            <h2>${item.nombre || 'Sin título'}</h2>
            <p><strong>Categoría:</strong> ${item.categoria || 'N/A'}</p>
            <p>${item.descripcion || 'Sin descripción disponible.'}</p>
        `;

        // Inyectar en el contenedor principal
        contenedorResultados.appendChild(tarjeta);
    });
}

// Función auxiliar para manejar estados visuales de error/carga
function mostrarEstado(mensaje, tipo) {
    contenedorEstado.className = `mensaje-${tipo}`;
    contenedorEstado.textContent = mensaje;
    contenedorEstado.classList.remove('oculto');
}