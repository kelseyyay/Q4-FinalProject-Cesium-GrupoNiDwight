let Data = [];

function loadData() {
  const savedData = localStorage.getItem("Data");
  Data = savedData ? JSON.parse(savedData) : [];
}

function updateLeaderboardDisplay() {
  loadData();

  if (Data.length === 0) {
    document.getElementById("leaderboard").innerHTML =
      "TOP 6 PLAYERS<br><br>1. ---<br>2. ---<br>3. ---<br>4. ---<br>5. ---<br><a class='mystery-entry' href='jumpscare.html'>6. ???</a>";
    return;
  }

  Data.sort(function (a, b) {
    return b.score - a.score;
  });

  Data = Data.slice(0, 5);

  let leaderboardText = "TOP 6 PLAYERS<br><br>";
  Data.forEach((entry, index) => {
    leaderboardText += `${index + 1}. ${entry.item}: ${entry.score} pts<br>`;
  });

  for (let i = Data.length; i < 5; i++) {
    leaderboardText += `${i + 1}. ---<br>`;
  }

  leaderboardText += "<a class='mystery-entry' href='jumpscare.html'>6. ???</a>";
  document.getElementById("leaderboard").innerHTML = leaderboardText;
}

document.addEventListener("DOMContentLoaded", updateLeaderboardDisplay);
