const API_URL = "http://localhost:5000/api";
const token = localStorage.getItem("token");
const userRole = localStorage.getItem("userRole");

if (!token || userRole !== "voter") window.location.href = "index.html";

// Helper: get user ID from JWT token
function getUserIdFromToken() {
  const payload = JSON.parse(atob(token.split(".")[1]));
  return payload.id;
}

// Load candidates for voting
async function loadCandidates() {
  const res = await fetch(`${API_URL}/admin/candidates`, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  const candidates = await res.json();

  const voteRes = await fetch(`${API_URL}/admin/votes`, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  const votes = await voteRes.json();

  const alreadyVoted = votes.some(v => v.user._id === getUserIdFromToken());
  const container = document.getElementById("candidates");
  container.innerHTML = "";

  if (alreadyVoted) {
    const msg = document.createElement("p");
    msg.innerText = "✅ You have already voted!";
    msg.style.fontWeight = "bold";
    container.appendChild(msg);
  } else {
    candidates.forEach(c => {
      const card = document.createElement("div");
      card.className = "candidate-card";
      card.innerHTML = `<span>${c.name} (${c.party})</span>`;
      const btn = document.createElement("button");
      btn.innerText = "Vote";
      btn.onclick = () => castVote(c._id);
      card.appendChild(btn);
      container.appendChild(card);
    });
  }
  loadResults(); // show live results
}

// Cast vote
async function castVote(candidateId) {
  const res = await fetch(`${API_URL}/auth/vote`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ candidateId })
  });

  const data = await res.json();
  alert(data.message);
  loadCandidates();
}

// Load results with animated vote bars
async function loadResults() {
  const res = await fetch(`${API_URL}/admin/votes`, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  const votes = await res.json();
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  // Count votes
  const countMap = {};
  votes.forEach(v => {
    const name = v.candidate.name;
    countMap[name] = (countMap[name] || 0) + 1;
  });

  const totalVotes = votes.length || 1; // avoid division by zero

  for (const [name, count] of Object.entries(countMap)) {
    const div = document.createElement("div");
    div.className = "result-card";

    const percent = Math.round((count / totalVotes) * 100);

    div.innerHTML = `
      <strong>${name}</strong> - ${count} votes
      <div class="vote-bar-container">
        <div class="vote-bar" style="width:0">${percent}%</div>
      </div>
    `;
    resultsDiv.appendChild(div);

    // Animate bar
    setTimeout(() => {
      div.querySelector(".vote-bar").style.width = percent + "%";
    }, 50);
  }
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

// Initialize
loadCandidates();
