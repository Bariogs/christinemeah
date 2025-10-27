// Load appointments from localStorage
const appointments = JSON.parse(localStorage.getItem("appointments")) || [];
const tableBody = document.querySelector("#history-table tbody");

// If there are no appointments
if (appointments.length === 0) {
  const row = document.createElement("tr");
  const cell = document.createElement("td");
  cell.colSpan = 6;
  cell.textContent = "No appointments filed yet.";
  cell.style.textAlign = "center";
  row.appendChild(cell);
  tableBody.appendChild(row);
} else {
  // Populate table with data
  appointments.forEach(app => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${app.name}</td>
      <td>${app.id}</td>
      <td>${app.course}</td>
      <td>${app.block}</td>
      <td>${app.reason}</td>
      <td>${app.date}</td>
    `;

    tableBody.appendChild(row);
  });
}

// Back button functionality
document.getElementById("back-btn").addEventListener("click", () => {
  window.location.href = "student.html";
});