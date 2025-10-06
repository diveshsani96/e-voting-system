const API_URL = "http://localhost:5000/api";
const token = localStorage.getItem("token");
const userRole = localStorage.getItem("userRole");

if (!token || userRole !== "admin") window.location.href = "index.html";

// Add candidate
async function addCandidate() {
  const name = document.getElementById("candidateName").value;
  const party = document.getElementById("candidateParty").value;

  if (!name || !party) {
    document.getElementById("candidateMessage").innerText = "Please enter both fields";
    return;
  }

  const res = await fetch(`${API_URL}/admin/add-candidate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ name, party })
  });

  const data = await res.json();
  document.getElementById("candidateMessage").innerText = data.message;

  if (res.ok) {
    document.getElementById("candidateName").value = "";
    document.getElementById("candidateParty").value = "";
    loadCandidates();
  }
}

// Load all candidates with delete & vote bars
async function loadCandidates() {
  const res = await fetch(`${API_URL}/admin/candidates`, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  const candidates = await res.json();

  const voteRes = await fetch(`${API_URL}/admin/votes`, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  const votes = await voteRes.json();

  const totalVotes = votes.length || 1;

  const container = document.getElementById("usersList");
  container.innerHTML = "<h3>Candidates</h3>";

  candidates.forEach(c => {
    const div = document.createElement("div");
    div.className = "candidate-card";

    const voteCount = votes.filter(v => v.candidate._id === c._id).length;
    const percent = Math.round((voteCount / totalVotes) * 100);

    div.innerHTML = `
      <span>${c.name} (${c.party})</span>
      <button onclick="deleteCandidate('${c._id}')">Delete</button>
      <div class="vote-bar-container" style="margin-top:5px;">
        <div class="vote-bar" style="width:0">${percent}%</div>
      </div>
    `;
    container.appendChild(div);

    setTimeout(() => {
      div.querySelector(".vote-bar").style.width = percent + "%";
    }, 50);
  });

  loadUsers();
}

// Delete candidate
async function deleteCandidate(id) {
  const res = await fetch(`${API_URL}/admin/delete-candidate/${id}`, {
    method: "DELETE",
    headers: { "Authorization": `Bearer ${token}` }
  });
  const data = await res.json();
  alert(data.message);
  loadCandidates();
}

// Load all users
async function loadUsers() {
  const res = await fetch(`${API_URL}/admin/users`, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  const users = await res.json();

  const container = document.getElementById("usersList");
  const userHeader = document.createElement("h3");
  userHeader.innerText = "Users";
  container.appendChild(userHeader);

  users.forEach(u => {
    const div = document.createElement("div");
    div.className = "result-card";
    div.innerText = `${u.name} (${u.email}) - Role: ${u.role}`;
    container.appendChild(div);
  });
}

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

// Initialize
loadCandidates();
