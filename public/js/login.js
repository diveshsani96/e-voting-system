document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("userRole", data.role);
      window.location.href = data.role === "admin" ? "admin.html" : "dashboard.html";
    } else {
      alert(data.message);
    }
  } catch (err) {
    alert("Login failed");
  }
});
