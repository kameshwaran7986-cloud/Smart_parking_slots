let form = document.getElementById("bookingform");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get the entered details
    let name = document.getElementById("name").value;
    let vehicleInput = document.getElementById("vehicle");
    let vehicle = vehicleInput.value.toUpperCase();
    vehicleInput.value = vehicle;
    let mobile = document.getElementById("mobile").value;
    let slot = document.getElementById("slot").value;
    let result = document.getElementById("result");

    if (!/^[0-9]{10}$/.test(mobile)) {
        result.textContent = "Enter a valid 10-digit mobile number.";
        return;
    }

    let rows = document.querySelectorAll("#slots table tr");
    let slotRow = Array.from(rows).find(function(row) {
        return row.cells[0] && row.cells[0].textContent.trim() === slot;
    });

    if (!slotRow) {
        result.textContent = "Slot " + slot + " could not be found.";
        return;
    }

    let statusCell = slotRow.cells[3];
    if (!statusCell.classList.contains("available")) {
        result.textContent = "Slot " + slot + " is already occupied.";
        return;
    }

    slotRow.cells[1].textContent = vehicle;
    slotRow.cells[2].textContent = mobile;
    statusCell.textContent = "Occupied";
    statusCell.classList.replace("available", "occupied");

    let availableCount = document.getElementById("available-count");
    let occupiedCount = document.getElementById("occupied-count");
    availableCount.textContent = Number(availableCount.textContent) - 1;
    occupiedCount.textContent = Number(occupiedCount.textContent) + 1;

    Array.from(document.getElementById("slot").options).forEach(function(option) {
        if (option.value === slot) {
            option.disabled = true;
        }
    });

    result.textContent =
        "Thank you " + name + ". Your vehicle " + vehicle +
        " is booked in slot " + slot;
});
