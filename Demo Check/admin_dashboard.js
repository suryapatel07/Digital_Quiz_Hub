/* ===== ADMIN DATA ===== */
let adminProfile = {
  name: "Admin User",
  email: "admin@quizhub.com"
};

/* ===== OPEN MODULE ===== */
function openModule(page) {
  window.location.href = page;
}

/* ===== OPEN EDIT MODAL ===== */
function openEditProfile() {
  document.getElementById("adminNameInput").value =
    adminProfile.name;

  new bootstrap.Modal(
    document.getElementById("editProfileModal")
  ).show();
}

/* ===== SAVE PROFILE ===== */
function saveAdminProfile() {
  const newName =
    document.getElementById("adminNameInput").value.trim();

  if (newName === "") return;

  adminProfile.name = newName;
  document.getElementById("adminNameText").textContent = newName;

  bootstrap.Modal.getInstance(
    document.getElementById("editProfileModal")
  ).hide();
}

/* ===== COUNT ANIMATION ===== */
document.querySelectorAll(".stat-card").forEach(card => {
  const target = +card.dataset.count;
  const counter = card.querySelector(".count");
  let count = 0;

  const update = () => {
    if (count < target) {
      count += Math.ceil(target / 50);
      counter.textContent = count;
      setTimeout(update, 30);
    } else {
      counter.textContent = target;
    }
  };
  update();
});
