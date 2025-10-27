document.addEventListener("DOMContentLoaded", () => {
  const appointmentBtn = document.getElementById("appointmentBtn");
  const historyBtn = document.getElementById("historyBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  // Load logged-in student data
  const currentUser = JSON.parse(localStorage.getItem("currentUserData"));

  if (currentUser && currentUser.userType === "student") {
    // Show profile info
    document.getElementById("studentName").textContent = currentUser.name;
    document.getElementById("studentID").textContent = currentUser.schoolId;
    document.getElementById("studentCourse").textContent = currentUser.course;
    document.getElementById("studentBlock").textContent = currentUser.block;

    // Profile picture
    const profileImg = document.getElementById("studentProfile");
    profileImg.src = currentUser.profileData || "default-profile.png";
  } else {
    // If no active session, redirect back to login
    window.location.href = "login.html";
    return;
  }

  // Redirects
  if (appointmentBtn) {
    appointmentBtn.addEventListener("click", () => {
      window.location.href = "appointments.html";
    });
  }

  if (historyBtn) {
    historyBtn.addEventListener("click", () => {
      window.location.href = "history_appointment.html";
    });
  }

  // --- Logout Functionality ---
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUserData"); // clear session
      alert("You have been logged out.");
      window.location.href = "login.html"; // redirect to login page
    });
  }
});
