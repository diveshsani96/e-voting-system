import { apiRequest } from "./api.js";

const resultsList = document.getElementById("resultsList");

async function loadResults() {
  // Fetch results from backend
  const results = await apiRequest("/elections/results", "GET");

  resultsList.innerHTML = results.map(r => `
    <div class="list-group-item ${r.isWinner ? 'winner' : ''}">
      ${r.candidate.name} (${r.candidate.party})
      <span class="badge bg-primary rounded-pill">${r.votes}</span>
    </div>
  `).join("");
}

loadResults();
