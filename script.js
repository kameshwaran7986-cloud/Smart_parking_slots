const form = document.getElementById("bookingform");
const slotSelect = document.getElementById("slot");
const result = document.getElementById("result");

function refreshDashboard() {
    const rows = document.querySelectorAll("#slots tbody tr");
    let available = 0;
    let occupied = 0;

    rows.forEach((row) => {
        const status = row.querySelector(".status");
        if (status.classList.contains("available")) {
            available++;
        } else {
            occupied++;
        }
    });

    Array.from(slotSelect.options).forEach((option) => {
        if (option.value === "") {
            return;
        }

        const row = Array.from(rows).find((slotRow) =>
            slotRow.cells[0].textContent.trim() === option.value
        );
        option.disabled = !row || !row.querySelector(".status").classList.contains("available");
    });

    document.getElementById("total-count").textContent = rows.length;
    document.getElementById("available-count").textContent = available;
    document.getElementById("occupied-count").textContent = occupied;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const vehicleInput = document.getElementById("vehicle");
    const vehicle = vehicleInput.value.trim().toUpperCase();
    const mobile = document.getElementById("mobile").value.trim();
    const slot = slotSelect.value;

    vehicleInput.value = vehicle;
    result.classList.remove("error");

    if (!/^[0-9]{10}$/.test(mobile)) {
        result.textContent = "Enter a valid 10-digit mobile number.";
        result.classList.add("error");
        return;
    }

    const slotRow = Array.from(document.querySelectorAll("#slots tbody tr")).find((row) =>
        row.cells[0].textContent.trim() === slot
    );

    if (!slotRow) {
        result.textContent = "Please select an available parking slot.";
        result.classList.add("error");
        return;
    }

    const status = slotRow.querySelector(".status");
    slotRow.cells[1].textContent = vehicle;
    slotRow.cells[2].textContent = mobile;
    status.textContent = "Occupied";
    status.classList.remove("available");
    status.classList.add("occupied");

    refreshDashboard();
    form.reset();
    result.textContent = `Booking confirmed for ${name}. ${vehicle} is assigned to ${slot}.`;
});

refreshDashboard();
