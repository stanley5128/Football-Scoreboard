let scoreA = 0;
let scoreB = 0;

function increaseScore(team) {
  if (team === "A") {
    scoreA++;

    document.getElementById("scoreA").textContent = scoreA;
  } else if (team === "B") {
    scoreB++;

    document.getElementById("scoreB").textContent = scoreB;
  }
}

function resetScores() {
  scoreA = 0;
  scoreB = 0;

  document.getElementById("scoreA").textContent = scoreA;

  document.getElementById("scoreB").textContent = scoreB;
}

function setTeamNames() {
  const teamAInput = document.getElementById("teamAInput").value.trim();
  const teamBInput = document.getElementById("teamBInput").value.trim;
  if (teamAInput) {
    document.getElementById("teamAName").textContent = teamAInput;
  }

  if (teamBInput) {
    document.getElementById("teamBName").textContent = teamBInput;
  }
}
