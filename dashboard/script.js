const API = "http://localhost:3001/api";

// -------------------------
// Load Active Vehicles Count
// -------------------------
async function loadVehicleCount() {
    try {
        const res = await fetch(`${API}/vehicles/count`);
        const data = await res.json();
        document.getElementById("vehicleCount").innerText = data.count;
    } catch (err) {
        console.error("Error loading vehicle count:", err);
    }
}

// -------------------------
// Load Active Vehicles Table
// -------------------------
async function loadVehicles() {
    try {
        const res = await fetch(`${API}/vehicles`);
        const rows = await res.json();

        const table = document.getElementById("vehicleTableBody");
        table.innerHTML = "";

        rows.forEach(v => {
            table.innerHTML += `
                <tr>
                    <td>${v.id}</td>
                    <td>${v.driver_name}</td>
                    <td>${v.phone_number}</td>
                    <td>${v.vehicle_number}</td>
                    <td>${v.login_time}</td>
                    <td>${v.status}</td>
                </tr>
            `;
        });
    } catch (err) {
        console.error("Error loading vehicles:", err);
    }
}

// -------------------------
// Load Trips Per Day Graph
// -------------------------
async function loadTripsChart() {
    try {
        const res = await fetch(`${API}/trips/daily`);
        const rows = await res.json();

        const labels = rows.map(r => r.date);
        const data = rows.map(r => r.count);

        new Chart(document.getElementById("tripsChart"), {
            type: "line",
            data: {
                labels,
                datasets: [{
                    label: "Trips Per Day",
                    data,
                    borderWidth: 2
                }]
            }
        });

    } catch (err) {
        console.error("Error loading chart:", err);
    }
}

// -------------------------
// INITIAL LOAD
// -------------------------
loadVehicleCount();
loadVehicles();
loadTripsChart();
