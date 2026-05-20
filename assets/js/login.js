const loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = document.querySelector("#username").value.trim();
  const password = document.querySelector("#password").value.trim();

  if (username.length === 0 || password.length === 0) {
    alert("Username dan password wajib diisi.");
    return;
  }

  window.location.href = "dashboard.html";
});
