function login() {
    const correo = document.getElementById('correo').value;
    const password = document.getElementById('password').value;

    fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, password })
    })
    .then(res => res.json())
    .then(data => {

        document.getElementById('mensaje').innerText = data.mensaje;

        if (data.token) {

            localStorage.setItem('token', data.token);
            localStorage.setItem('rol', data.rol);
            localStorage.setItem('nombre', data.nombre);
            if (data.rol === 'ADMIN') {
                window.location.href = '/admin.html';
            } else {
                window.location.href = '/dashboard.html';
            }

        }
    })
    .catch(() => {
        document.getElementById('mensaje').innerText = "Error de conexión";
    });
}
