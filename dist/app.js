const nombre = "Goku";
// Cargar animes del localStorage al abrir la app
function cargarDelLocalStorage() {
    const animesStorage = localStorage.getItem('animes');
    return animesStorage ? JSON.parse(animesStorage) : [];
}
// Guardar animes en localStorage
function guardarEnLocalStorage(animes) {
    localStorage.setItem('animes', JSON.stringify(animes));
}
// Mostrar animes según el estado
function mostrarAnimes(estado, titulo) {
    const tbody = document.getElementById('animeTableBody');
    const sectionTitle = document.getElementById('sectionTitle');
    const animes = cargarDelLocalStorage();
    const animesFiltered = animes.filter(anime => anime.state === estado);
    // Actualizar título
    sectionTitle.textContent = titulo;
    // Limpiar tabla
    tbody.innerHTML = '';
    // Si no hay animes
    if (animesFiltered.length === 0) {
        const fila = tbody.insertRow();
        const celda = fila.insertCell(0);
        celda.colSpan = 4;
        celda.textContent = 'Usted no está viendo ningún anime';
        celda.style.textAlign = 'center';
        celda.style.padding = '20px';
        celda.style.fontStyle = 'italic';
        celda.style.color = '#6c757d';
        return;
    }
    // Mostrar animes
    animesFiltered.forEach(anime => {
        const fila = tbody.insertRow();
        fila.insertCell(0).textContent = anime.name;
        fila.insertCell(1).textContent = anime.genre;
        fila.insertCell(2).textContent = anime.state;
        // Celda de acciones
        const celdaAcciones = fila.insertCell(3);
        celdaAcciones.style.display = 'flex';
        celdaAcciones.style.gap = '10px';
        // Botón eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.style.padding = '5px 10px';
        btnEliminar.style.backgroundColor = '#dc3545';
        btnEliminar.style.color = 'white';
        btnEliminar.style.border = 'none';
        btnEliminar.style.borderRadius = '4px';
        btnEliminar.style.cursor = 'pointer';
        btnEliminar.onclick = () => eliminarAnime(anime.name);
        celdaAcciones.appendChild(btnEliminar);
        // Botón "Terminado" solo en la lista de "Viendo"
        if (estado === 'Viendo') {
            const btnTerminado = document.createElement('button');
            btnTerminado.textContent = 'Terminado';
            btnTerminado.style.padding = '5px 10px';
            btnTerminado.style.backgroundColor = '#28a745';
            btnTerminado.style.color = 'white';
            btnTerminado.style.border = 'none';
            btnTerminado.style.borderRadius = '4px';
            btnTerminado.style.cursor = 'pointer';
            btnTerminado.onclick = () => marcarComoTerminado(anime.name);
            celdaAcciones.appendChild(btnTerminado);
        }
    });
}
// Mostrar animes viendo
function mostrarAnimesViendo() {
    mostrarAnimes('Viendo', 'Viendo');
}
// Mostrar animes vistos
function mostrarAnimesVistos() {
    mostrarAnimes('Visto', 'Vistos');
}
// Mostrar animes en espera
function mostrarAnimesEspera() {
    mostrarAnimes('En Espera', 'En Espera');
}
// Eliminar anime
function eliminarAnime(nombre) {
    let animes = cargarDelLocalStorage();
    animes = animes.filter(anime => anime.name !== nombre);
    guardarEnLocalStorage(animes);
    // Recargar la vista actual
    const sectionTitle = document.getElementById('sectionTitle');
    const titulo = sectionTitle.textContent || 'Viendo';
    if (titulo === 'Viendo') {
        mostrarAnimesViendo();
    }
    else if (titulo === 'Vistos') {
        mostrarAnimesVistos();
    }
    else if (titulo === 'En Espera') {
        mostrarAnimesEspera();
    }
}
// Marcar anime como terminado
function marcarComoTerminado(nombre) {
    let animes = cargarDelLocalStorage();
    const anime = animes.find(a => a.name === nombre);
    if (anime) {
        anime.state = 'Visto';
        guardarEnLocalStorage(animes);
        mostrarAnimesViendo();
    }
}
// Marcar nav item como activo
function marcarNavActivo(id) {
    const btnViendo = document.getElementById('btnViendo');
    const btnVistos = document.getElementById('btnVistos');
    const btnEspera = document.getElementById('btnEspera');
    // Remover clase activa de todos
    btnViendo.classList.remove('active');
    btnVistos.classList.remove('active');
    btnEspera.classList.remove('active');
    // Agregar clase activa al seleccionado
    const elemento = document.getElementById(id);
    if (elemento) {
        elemento.classList.add('active');
    }
}
// Agregar nuevo anime
function agregarAnime() {
    const inputNombre = document.getElementById('inputNombre');
    const inputGenero = document.getElementById('inputGenero');
    const inputEstado = document.getElementById('inputEstado');
    const nombre = inputNombre.value.trim();
    const genre = inputGenero.value.trim();
    const state = inputEstado.value;
    // Validar que los campos no estén vacíos
    if (!nombre || !genre || !state) {
        alert('Por favor completa todos los campos');
        return;
    }
    // Crear el anime
    const nuevoAnime = {
        name: nombre,
        genre: genre,
        state: state
    };
    // Agregar al localStorage
    let animes = cargarDelLocalStorage();
    animes.push(nuevoAnime);
    guardarEnLocalStorage(animes);
    // Limpiar el formulario
    inputNombre.value = '';
    inputGenero.value = '';
    inputEstado.value = '';
    // Mostrar el anime en la sección correspondiente
    if (state === 'Viendo') {
        mostrarAnimesViendo();
        marcarNavActivo('btnViendo');
    }
    else if (state === 'Visto') {
        mostrarAnimesVistos();
        marcarNavActivo('btnVistos');
    }
    else if (state === 'En Espera') {
        mostrarAnimesEspera();
        marcarNavActivo('btnEspera');
    }
}
// Event listeners para el nav
document.addEventListener('DOMContentLoaded', () => {
    const btnViendo = document.getElementById('btnViendo');
    const btnVistos = document.getElementById('btnVistos');
    const btnEspera = document.getElementById('btnEspera');
    const formAnime = document.getElementById('formAnime');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav__menu');
    // Toggle menu hamburguesa
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            navToggle.classList.toggle('active');
        });
        // Cerrar menú al hacer click en un link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                navToggle.classList.remove('active');
            });
        });
        // Cerrar menú al hacer click fuera
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('open');
                navToggle.classList.remove('active');
            }
        });
    }
    btnViendo.addEventListener('click', (e) => {
        e.preventDefault();
        mostrarAnimesViendo();
        marcarNavActivo('btnViendo');
    });
    btnVistos.addEventListener('click', (e) => {
        e.preventDefault();
        mostrarAnimesVistos();
        marcarNavActivo('btnVistos');
    });
    btnEspera.addEventListener('click', (e) => {
        e.preventDefault();
        mostrarAnimesEspera();
        marcarNavActivo('btnEspera');
    });
    // Manejar el agregar anime
    if (formAnime) {
        formAnime.addEventListener('submit', (e) => {
            e.preventDefault();
            agregarAnime();
        });
    }
    // Mostrar la lista de viendo al cargar
    mostrarAnimesViendo();
    marcarNavActivo('btnViendo');
});
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('Service Worker registrado', reg))
            .catch(err => console.log('Error al registrar SW', err));
    });
}
