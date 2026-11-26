let personajes = [];

const container = document.getElementById('personajesContainer');
const agregarPersonajeForm = document.getElementById('agregarPersonajeForm');
const filtroEspecie = document.getElementById('filtroEspecie');
const filtroEstado = document.getElementById('filtroEstado');
const busqueda = document.getElementById('busqueda');

async function obtenerPersonajes() {
    try {
        const response = await fetch('https://rickandmortyapi.com/api/character');
        const data = await response.json();
        personajes = data.results;

        actualizarFiltros();
        mostrarPersonajes(personajes);
    } catch (error) {
        console.error('Error al fetchear la API:', error);
        container.innerHTML = '<p>Hubo un error al cargar los personajes.</p>';
    }
}

function mostrarPersonajes(listaPersonajes) {
    container.innerHTML = '';

    listaPersonajes.forEach(personaje => {
        container.innerHTML += `
            <div class="tarjeta">
                <img src="${personaje.image}" alt="${personaje.name}">
                <div class="tarjeta-info">
                    <h2>${personaje.name}</h2>
                    <p class="origen">Origen: ${personaje.origin.name}</p>
                    <div class="badges">
                        <span class="especie">${personaje.species}</span>
                        <span class="estado">${personaje.status}</span>
                    </div>
                </div>
            </div>
        `;
    });
}

function actualizarFiltros() {
    const especiesUnicas = [...new Set(personajes.map(p => p.species))].sort();
    const estadosUnicos = [...new Set(personajes.map(p => p.status))].sort();

    filtroEspecie.innerHTML = '<option value="">Todas las especies</option>';
    especiesUnicas.forEach(especie => {
        filtroEspecie.innerHTML += `<option value="${especie}">${especie}</option>`;
    });

    filtroEstado.innerHTML = '<option value="">Todos los estados</option>';
    estadosUnicos.forEach(estado => {
        filtroEstado.innerHTML += `<option value="${estado}">${estado}</option>`;
    });
}

function filtrar() {
    let personajesFiltrados = personajes.filter(personaje => {
        return personaje.species.includes(filtroEspecie.value) &&
               personaje.status.includes(filtroEstado.value);
    });

    mostrarPersonajes(personajesFiltrados);
}

function buscar() {
    const texto = busqueda.value.toLowerCase();
    let personajesFiltrados = personajes.filter(personaje => {
        return personaje.name.toLowerCase().includes(texto) ||
               personaje.species.toLowerCase().includes(texto) ||
               personaje.status.toLowerCase().includes(texto) ||
               personaje.origin.name.toLowerCase().includes(texto);
    });

    mostrarPersonajes(personajesFiltrados);
}

filtroEspecie.addEventListener('change', filtrar);
filtroEstado.addEventListener('change', filtrar);
busqueda.addEventListener('input', buscar);

agregarPersonajeForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nombre = document.getElementById('nombrePersonaje').value.trim();
    const especie = document.getElementById('especiePersonaje').value.trim();
    const estado = document.getElementById('estadoPersonaje').value.trim();
    const origen = document.getElementById('origenPersonaje').value.trim();
    const imagenInput = document.getElementById('imagenPersonaje').value.trim();

    const nuevoPersonaje = {
        name: nombre,
        species: especie,
        status: estado,
        origin: { name: origen },
        image: imagenInput || 'https://rickandmortyapi.com/api/character/avatar/19.jpeg'
    };

    personajes.unshift(nuevoPersonaje);

    mostrarPersonajes(personajes);
    actualizarFiltros();

    agregarPersonajeForm.reset();
});

obtenerPersonajes();