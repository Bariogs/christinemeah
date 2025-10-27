document.addEventListener("DOMContentLoaded", () => {
  const addMedicineBtn = document.getElementById("add-medicine-btn");
  const tableBody = document.querySelector("#data-table tbody");

  // Load medicines & appointments from localStorage
  let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  let completedAppointments = JSON.parse(localStorage.getItem("completedAppointments")) || [];

  // --- Render Appointments ---
  function renderAppointments() {
    tableBody.innerHTML = "";

    if (appointments.length === 0) {
      const row = document.createElement("tr");
      row.innerHTML = `<td colspan="9">No appointments found</td>`;
      tableBody.appendChild(row);
    } else {
      appointments.forEach((app, appIndex) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${app.name}</td>
          <td>${app.id}</td>
          <td>${app.course}</td>
          <td>${app.block}</td>
          <td>${app.reason}</td>
          <td>
            <select class="medicine-select">
              <option disabled selected>Select medicine</option>
              ${medicines.map(m => `<option value="${m.name}">${m.name}</option>`).join("")}
            </select>
          </td>
          <td><input type="number" class="quantity" placeholder="Quantity" min="1"></td>
          <td><input type="text" class="notes" placeholder="Notes / Suggestions"></td>
          <td><button class="complete-btn">Complete</button></td>
        `;
        tableBody.appendChild(row);

        row.querySelector(".complete-btn").addEventListener("click", () => {
          const select = row.querySelector(".medicine-select");
          const quantityInput = row.querySelector(".quantity");
          const notesInput = row.querySelector(".notes");
          const qty = parseInt(quantityInput.value);

          if (!select.value) {
            alert("Please select a medicine.");
            return;
          }
          if (isNaN(qty) || qty < 1) {
            alert("Please enter a valid quantity.");
            return;
          }

          // Reduce stock
          const medIndex = medicines.findIndex(m => m.name === select.value);
          if (medIndex > -1) {
            medicines[medIndex].stock -= qty;
            if (medicines[medIndex].stock < 0) medicines[medIndex].stock = 0;
            localStorage.setItem("medicines", JSON.stringify(medicines));
          }

          // Save completed appointment details
          const completedData = {
            name: app.name,
            id: app.id,
            course: app.course,
            block: app.block,
            reason: app.reason,
            medicine: select.value,
            quantity: qty,
            notes: notesInput.value
          };
          completedAppointments.push(completedData);
          localStorage.setItem("completedAppointments", JSON.stringify(completedAppointments));

          // Remove appointment from current list
          appointments.splice(appIndex, 1);
          localStorage.setItem("appointments", JSON.stringify(appointments));

          row.remove(); // remove row visually
          renderMedicines();
        });
      });
    }
  }

  // --- Render Medicines with Stock Circles ---
  const medicineContainer = document.createElement("div");
  medicineContainer.id = "medicine-container";
  medicineContainer.innerHTML = "<h3>Medicines & Stocks</h3>";
  document.body.insertBefore(medicineContainer, document.getElementById("data-table"));

  function renderMedicines() {
    medicineContainer.innerHTML = "<h3>Medicines & Stocks</h3>";
    const row = document.createElement("div");
    row.className = "medicine-row";

    medicines.forEach((med, index) => {
      const percentage = ((med.stock / 1000) * 100).toFixed(1);
      const medDiv = document.createElement("div");
      medDiv.className = "medicine-item";
      medDiv.innerHTML = `
        <div class="circle" style="--percent:${percentage}">
          <span>${percentage}%</span>
        </div>
        <div class="med-info">
          <strong>${med.name}</strong><br>
          ${med.stock}/1000 stocks
        </div>
        
        <div class="buttons">
          <button class="plus-btn" data-index="${index}">+</button>
          <button class="delete-btn" data-index="${index}">Delete</button>
        </div>
      `;
      row.appendChild(medDiv);
    });

    medicineContainer.appendChild(row);

    // Buttons and Inputs
    document.querySelectorAll(".delete-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        const idx = e.target.dataset.index;
        medicines.splice(idx, 1);
        localStorage.setItem("medicines", JSON.stringify(medicines));
        renderMedicines();
        renderAppointments();
      });
    });

    document.querySelectorAll(".plus-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        const idx = e.target.dataset.index;
        medicines[idx].stock += 20;
        if (medicines[idx].stock > 1000) medicines[idx].stock = 1000;
        localStorage.setItem("medicines", JSON.stringify(medicines));
        renderMedicines();
        renderAppointments();
      });
    });

    document.querySelectorAll(".quantity").forEach(input => {
      input.addEventListener("input", e => {
        const idx = e.target.dataset.index;
        medicines[idx].quantity = e.target.value;
        localStorage.setItem("medicines", JSON.stringify(medicines));
      });
    });

    document.querySelectorAll(".notes").forEach(input => {
      input.addEventListener("input", e => {
        const idx = e.target.dataset.index;
        medicines[idx].notes = e.target.value;
        localStorage.setItem("medicines", JSON.stringify(medicines));
      });
    });
  }

  // --- Add Medicine ---
  addMedicineBtn.addEventListener("click", () => {
    const medName = prompt("Enter medicine name:");
    if (!medName) return;

    let stock = parseInt(prompt("Enter total stock (max 1000):"));
    if (isNaN(stock) || stock < 1) {
      alert("Invalid stock amount.");
      return;
    }
    if (stock > 1000) stock = 1000;

    medicines.push({ name: medName, stock: stock, quantity: "", notes: "" });
    localStorage.setItem("medicines", JSON.stringify(medicines));

    renderMedicines();
    renderAppointments();
  });

  // Initial render
  renderMedicines();
  renderAppointments();
});




 // Back button
    document.getElementById("back-btn").addEventListener("click", () => {
      window.location.href = "nurse.html";
    });
