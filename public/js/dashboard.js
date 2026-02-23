const token = localStorage.getItem('token');
const nombre = localStorage.getItem('nombre');

if (!token) {
    window.location.href = '/';
}

document.getElementById('nombreUsuario').innerText = nombre;

// Aquí después conectaremos métricas reales
