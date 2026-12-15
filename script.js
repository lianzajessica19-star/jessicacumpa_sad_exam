const modeBtn = document.getElementById("modeBtn");
const reserveForm = document.getElementById("reserveForm");
const formMessage = document.getElementById("formMessage");

modeBtn.addEventListener("click", () => {
  document.body.classList.toggle("cozy-amber");
  const isAmber = document.body.classList.contains("cozy-amber");
  modeBtn.textContent = isAmber ? "Default Mode" : "Warm Mode";
});

reserveForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fullName = document.getElementById("fullName").value.trim();
  const emailAddress = document.getElementById("emailAddress").value.trim();
  const brightness = document.getElementById("brightnessSelect").value;

  if (!fullName || !emailAddress) {
    formMessage.textContent = "Please enter your name and email address.";
    return;
  }

  formMessage.textContent = `Reservation saved for ${fullName} (${brightness}).`;
  reserveForm.reset();
});