const API_URL = "http://localhost:5000/api/auth";

async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role })
  });

  const data = await res.json();
  document.getElementById("message").innerText = data.message;

  if (res.ok) window.location.href = "index.html";
}

async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  const messageEl = document.getElementById("message");

  if (res.ok) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("userRole", data.user.role);
    window.location.href = "dashboard.html";
  } else {
    messageEl.innerText = data.message;
  }
}
