const token = localStorage.getItem('token');

if (!token) {
    window.location.href = '/';
}

async function subirDocumento() {

    const archivoInput = document.getElementById('archivo');
    const archivo = archivoInput.files[0];

    if (!archivo) {
        alert("Selecciona un archivo");
        return;
    }

    const formData = new FormData();
    formData.append('archivo', archivo);

    const res = await fetch('/api/documentos', {
        method: 'POST',
        headers: {
            'Authorization': 'Bearer ' + token
        },
        body: formData
    });

    const data = await res.json();
    document.getElementById('mensaje').innerText = data.mensaje;
}
