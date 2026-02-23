const token = localStorage.getItem('token');

if (!token) window.location.href = '/';

async function cargarMetricas() {

    const res = await fetch('/api/metricas', {
        headers: { 'Authorization': 'Bearer ' + token }
    });

    const data = await res.json();

    document.getElementById('total').innerText = data.total;
    document.getElementById('exitosos').innerText = data.exitosos;
    document.getElementById('fallidos').innerText = data.fallidos;

    // Gráfica módulos
    new Chart(document.getElementById('modulosChart'), {
        type: 'bar',
        data: {
            labels: Object.keys(data.porModulo),
            datasets: [{
                label: 'Acciones',
                data: Object.values(data.porModulo)
            }]
        }
    });

    // Gráfica días
    new Chart(document.getElementById('diasChart'), {
        type: 'line',
        data: {
            labels: Object.keys(data.porDia),
            datasets: [{
                label: 'Acciones por día',
                data: Object.values(data.porDia)
            }]
        }
    });
}

cargarMetricas();
