var form = document.getElementById("bookingform");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get the entered details
    var name = document.getElementById("name").value;
    var vehicle = document.getElementById("vehicle").value;
    var slot = document.getElementById("slot").value;
    var result = document.getElementById("result");
    var rows = document.querySelectorAll("#slots table tr");
    var slotRow = Array.from(rows).find(function(row) {
        return row.cells[0] && row.cells[0].textContent.trim() === slot;
    });

    if (!slotRow) {
        result.textContent = "Slot " + slot + " could not be found.";
        return;
    }

    var statusCell = slotRow.cells[2];
    if (!statusCell.classList.contains("available")) {
        result.textContent = "Slot " + slot + " is already occupied.";
        return;
    }

    slotRow.cells[1].textContent = vehicle;
    statusCell.textContent = "Occupied";
    statusCell.classList.replace("available", "occupied");

    Array.from(document.getElementById("slot").options).forEach(function(option) {
        if (option.value === slot) {
            option.disabled = true;
        }
    });

    result.textContent =
        "Thank you " + name + ". Your vehicle " + vehicle +
        " is booked in slot " + slot;
});
