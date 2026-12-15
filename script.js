const themeBtn = document.getElementById("themeBtn");
const reserveBtn = document.getElementById("reserveBtn");
const statusText = document.getElementById("statusText");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("alt-bg");
});

reserveBtn.addEventListener("click", () => {
  statusText.textContent = "Mug reservation noted!";
});