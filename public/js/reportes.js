const token = localStorage.getItem('token');
let datosActuales = [];

if (!token) window.location.href = '/';

async function generarReporte() {

    const desde = document.getElementById('desde').value;
    const hasta = document.getElementById('hasta').value;
    const modulo = document.getElementById('modulo').value;

    const query = new URLSearchParams({ desde, hasta, modulo }).toString();

    const res = await fetch(`/api/reportes?${query}`, {
        headers: { 'Authorization': 'Bearer ' + token }
    });

    const data = await res.json();
    datosActuales = data;

    const tabla = document.getElementById('tablaReportes');
    tabla.innerHTML = '';

    data.forEach(item => {
        tabla.innerHTML += `
        <tr>
            <td>${item.accion}</td>
            <td>${item.modulo}</td>
            <td>${item.resultado}</td>
            <td>${item.usuario}</td>
            <td>${item.fecha}</td>
        </tr>`;
    });
}

function exportarCSV() {

    if (!datosActuales.length) {
        alert("No hay datos para exportar");
        return;
    }

    let csv = "Accion,Modulo,Resultado,Usuario,Fecha\n";

    datosActuales.forEach(r => {
        csv += `${r.accion},${r.modulo},${r.resultado},${r.usuario},${r.fecha}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = "reporte.csv";
    a.click();
}
