const token = localStorage.getItem('token');
const nombre = localStorage.getItem('nombre');

if (!token) {
    window.location.href = '/';
}

document.getElementById('adminNombre').innerText = nombre;


if (!token) {
    window.location.href = '/';
}

async function cargarUsuarios() {

   const res = await fetch('/api/users', {
    headers: { 'Authorization': 'Bearer ' + token }
});

    if (!res.ok) {
    const text = await res.text();
    console.error(text);
    return;
}

    const data = await res.json();


    const tabla = document.getElementById('tablaUsuarios');
    tabla.innerHTML = '';

    data.forEach(user => {

        tabla.innerHTML += `
            <tr>
                <td>${user.nombre}</td>
                <td>${user.correo}</td>
                <td>${user.rol}</td>
                <td>${user.estado ? 'Activo' : 'Inactivo'}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="eliminar('${user.id}')">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

async function crearUsuario() {

    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    const password = document.getElementById('password').value;
    const rol = document.getElementById('rol').value;

    await fetch('/api/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({ nombre, correo, password, rol })
    });

    cargarUsuarios();
}

async function eliminar(id) {

    await fetch('/api/users/' + id, {
        method: 'DELETE',
        headers: {
            'Authorization': 'Bearer ' + token
        }
    });

    cargarUsuarios();
}

cargarUsuarios();

function logout() {
    localStorage.clear();
}
