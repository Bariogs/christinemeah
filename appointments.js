document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector("#appointments-table tbody");

  // Get appointments from localStorage
  const appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  // If no appointments, show message
  if (appointments.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="5">No appointments found</td>`;
    tableBody.appendChild(row);
  } else {
    // Loop through appointments and add rows
    appointments.forEach(app => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${app.name}</td>
        <td>${app.id}</td>
        <td>${app.course}</td>
        <td>${app.block}</td>
        <td>${app.reason}</td>
      `;
      tableBody.appendChild(row);
    });
  }

  // Back button functionality
  const backBtn = document.getElementById("back-btn");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      window.location.href = "student.html"; // go back to student dashboard
    });
  }
});
