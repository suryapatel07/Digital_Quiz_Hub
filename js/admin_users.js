/* ===== SAMPLE USER DATA ===== */
let users = [
  { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", active: true },
  { id: 2, name: "Anita Verma", email: "anita@gmail.com", active: true },
  { id: 3, name: "Suresh Kumar", email: "suresh@gmail.com", active: false },
  { id: 4, name: "Pooja Singh", email: "pooja@gmail.com", active: true }
];

const userTable = document.getElementById("userTable");
const output = document.getElementById("userActionOutput");

/* ===== RENDER USERS ===== */
function renderUsers(data) {
  userTable.innerHTML = "";
  data.forEach((user, index) => {
    userTable.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>
          <span class="badge ${user.active ? "badge-active" : "badge-inactive"}">
            ${user.active ? "Active" : "Inactive"}
          </span>
        </td>
        <td>
          <button class="btn btn-outline-primary btn-sm"
            onclick="toggleStatus(${user.id})">
            ${user.active ? "Deactivate" : "Activate"}
          </button>

          <button class="btn btn-outline-danger btn-sm"
            onclick="deleteUser(${user.id})">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

renderUsers(users);

/* ===== TOGGLE STATUS ===== */
function toggleStatus(id) {
  users = users.map(user => {
    if (user.id === id) {
      user.active = !user.active;
      output.innerHTML =
        `User <strong>${user.name}</strong> is now
         <strong>${user.active ? "Active" : "Inactive"}</strong>.`;
    }
    return user;
  });
  renderUsers(users);
}

/* ===== DELETE USER ===== */
function deleteUser(id) {
  const user = users.find(u => u.id === id);
  if (confirm(`Delete user ${user.name}?`)) {
    users = users.filter(u => u.id !== id);
    output.innerHTML =
      `User <strong>${user.name}</strong> has been deleted.`;
    renderUsers(users);
  }
}

/* ===== SEARCH ===== */
document.getElementById("searchUser").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(value) ||
    user.email.toLowerCase().includes(value)
  );
  renderUsers(filtered);
});
