let dailyGoal = 0;
let totalIntake = 0;

function calculateGoal() {
  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value;

  if (!weight || !height) {
    alert("Please enter both height and weight!");
    return;
  }

  dailyGoal = weight * 35;
  totalIntake = 0;

  localStorage.setItem("weight", weight);
  localStorage.setItem("height", height);
  localStorage.setItem("goal", dailyGoal);
  localStorage.setItem("intake", totalIntake);

  document.getElementById("goalResult").innerText =
    `Your Daily Goal: ${dailyGoal} ml`;

  updateProgress();
}

function addWater() {
  if (dailyGoal === 0) {
    alert("Set your goal first!");
    return;
  }

  totalIntake += 200;
  if (totalIntake > dailyGoal) totalIntake = dailyGoal;
  localStorage.setItem("intake", totalIntake);
  updateProgress();
}

function updateProgress() {
  const percent = Math.min((totalIntake / dailyGoal) * 100, 100);
  const bar = document.getElementById("progressBar");
  bar.style.width = percent + "%";
  bar.innerText = `${Math.round(percent)}%`;
}

// Reminder every 2 mins
setInterval(() => {
  alert("💧 Reminder: Time to drink water!");
}, 120000);

// Load from localStorage
window.onload = () => {
  const savedWeight = localStorage.getItem("weight");
  const savedHeight = localStorage.getItem("height");
  const savedGoal = localStorage.getItem("goal");
  const savedIntake = localStorage.getItem("intake");
  const savedDark = localStorage.getItem("darkMode");

  if (savedWeight) document.getElementById("weight").value = savedWeight;
  if (savedHeight) document.getElementById("height").value = savedHeight;
  if (savedGoal) {
    dailyGoal = parseInt(savedGoal);
    document.getElementById("goalResult").innerText =
      `Your Daily Goal: ${dailyGoal} ml`;
  }

  if (savedIntake) totalIntake = parseInt(savedIntake);
  updateProgress();

  if (savedDark === "true") {
    document.body.classList.add("dark");
    document.getElementById("darkToggle").checked = true;
  }
};

// Dark mode toggle
function toggleDarkMode() {
  const isDark = document.getElementById("darkToggle").checked;
  document.body.classList.toggle("dark", isDark);
  localStorage.setItem("darkMode", isDark);
}

