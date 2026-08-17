async function loadBeds() {
    try {
        const response = await fetch("http://localhost:5000/api/beds");
        const beds = await response.json();

        const total = beds.length;
        const available = beds.filter(
            bed => bed.status === "Available"
        ).length;

        const occupied = beds.filter(
            bed => bed.status === "Occupied"
        ).length;

        document.getElementById("totalBeds").textContent = total;
        document.getElementById("availableBeds").textContent = available;
        document.getElementById("occupiedBeds").textContent = occupied;

        const table = document.getElementById("bedTable");

        table.innerHTML = "";

        beds.forEach(bed => {
            const row = `
                <tr>
                    <td>${bed.id}</td>
                    <td>${bed.ward}</td>
                    <td>${bed.type}</td>
                    <td>${bed.status}</td>
                </tr>
            `;

            table.innerHTML += row;
        });

    } catch (error) {
        console.error("Error loading beds:", error);
    }
}

loadBeds();