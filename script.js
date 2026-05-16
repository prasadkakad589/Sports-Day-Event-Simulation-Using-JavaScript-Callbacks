const output = document.getElementById("output");
const startBtn = document.getElementById("startBtn");

// Utility function for UI + console
function logMessage(message) {
  console.log(message);

  const div = document.createElement("div");
  div.className = "log";
  div.innerHTML = message;

  output.appendChild(div);
}

// Opening Ceremony
function OpeningCeremony(callback) {
  output.innerHTML = "";

  let score = {
    Red: 0,
    Blue: 0,
    Green: 0,
    Yellow: 0
  };

  let count = 0;

  logMessage("🏁 Opening Ceremony Started...");

  const interval = setInterval(() => {
    count++;
    logMessage(`⏳ Event starts in ${count} second(s)...`);

    if (count === 3) {
      clearInterval(interval);

      logMessage("🎉 Sports Day Events Begin!");
      callback(score);
    }
  }, 1000);
}

// Race100M Event
function Race100M(score, callback) {

  setTimeout(() => {

    logMessage("🏃 100M Race Started...");

    // Generate random race times
    let raceTimes = {
      Red: (Math.random() * 6 + 10).toFixed(2),
      Blue: (Math.random() * 6 + 10).toFixed(2),
      Green: (Math.random() * 6 + 10).toFixed(2),
      Yellow: (Math.random() * 6 + 10).toFixed(2)
    };

    console.log("Race Times:", raceTimes);

    // Convert object to sortable array
    let sorted = Object.entries(raceTimes).sort((a, b) => a[1] - b[1]);

    // Award points
    score[sorted[0][0]] += 50;
    score[sorted[1][0]] += 25;

    logMessage(`🥇 ${sorted[0][0]} came 1st and gets 50 points`);
    logMessage(`🥈 ${sorted[1][0]} came 2nd and gets 25 points`);

    logMessage(`📊 Updated Scores: ${JSON.stringify(score)}`);

    callback(score);

  }, 3000);
}

// LongJump Event
function LongJump(score, callback) {

  setTimeout(() => {

    logMessage("🤾 Long Jump Event Started...");

    const colors = ["Red", "Blue", "Green", "Yellow"];

    const winner = colors[Math.floor(Math.random() * colors.length)];

    score[winner] += 150;

    logMessage(`🏅 ${winner} won the Long Jump and gets 150 points`);

    logMessage(`📊 Updated Scores: ${JSON.stringify(score)}`);

    callback(score);

  }, 2000);
}

// HighJump Event
function HighJump(score, callback) {

  setTimeout(() => {

    logMessage("🏆 High Jump Event Started...");

    const userInput = prompt(
      "Enter the team color that performed the highest jump (Red, Blue, Green, Yellow):"
    );

    if (!userInput) {

      logMessage("❌ Event was cancelled");

    } else {

      const team =
        userInput.charAt(0).toUpperCase() +
        userInput.slice(1).toLowerCase();

      if (score.hasOwnProperty(team)) {

        score[team] += 100;

        logMessage(`🎯 ${team} gets 100 points for High Jump`);

      } else {

        logMessage("⚠ Invalid Team Name");
      }
    }

    logMessage(`📊 Updated Scores: ${JSON.stringify(score)}`);

    callback(score);

  }, 1000);
}

// Award Ceremony
function AwardCeremony(score) {

  setTimeout(() => {

    logMessage("🎊 Award Ceremony Started...");

    // Sort scores
    let sortedScores = Object.entries(score).sort((a, b) => b[1] - a[1]);

    logMessage(`🥇 First Place: ${sortedScores[0][0]} (${sortedScores[0][1]} points)`);
    logMessage(`🥈 Second Place: ${sortedScores[1][0]} (${sortedScores[1][1]} points)`);
    logMessage(`🥉 Third Place: ${sortedScores[2][0]} (${sortedScores[2][1]} points)`);

    console.log("Final Scores:", score);

  }, 1000);
}

// Start Button
startBtn.addEventListener("click", () => {

  OpeningCeremony((score) => {

    Race100M(score, (score) => {

      LongJump(score, (score) => {

        HighJump(score, (score) => {

          AwardCeremony(score);

        });

      });

    });

  });

});