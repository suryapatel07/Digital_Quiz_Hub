/* ===== SAMPLE CATEGORY DATA ===== */
let categories = [
  { id: 1, name: "Programming", active: true },
  { id: 2, name: "Aptitude", active: true },
  { id: 3, name: "General Knowledge", active: true },
  { id: 4, name: "Database & SQL", active: false }
];

const categoryTable = document.getElementById("categoryTable");
const output = document.getElementById("categoryOutput");

/* ===== RENDER CATEGORIES ===== */
function renderCategories(data) {
  categoryTable.innerHTML = "";
  data.forEach((cat, index) => {
    categoryTable.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${cat.name}</td>
        <td>
          <span class="badge ${cat.active ? "badge-active" : "badge-inactive"}">
            ${cat.active ? "Active" : "Inactive"}
          </span>
        </td>
        <td>
          <button class="btn btn-outline-primary btn-sm"
            onclick="toggleCategory(${cat.id})">
            ${cat.active ? "Disable" : "Enable"}
          </button>

          <button class="btn btn-outline-danger btn-sm"
            onclick="deleteCategory(${cat.id})">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

renderCategories(categories);

/* ===== ADD CATEGORY ===== */
function addCategory() {
  const input = document.getElementById("categoryName");
  const name = input.value.trim();

  if (name === "") return;

  categories.push({
    id: Date.now(),
    name: name,
    active: true
  });

  output.innerHTML =
    `Category <strong>${name}</strong> added successfully.`;

  input.value = "";
  renderCategories(categories);
}

/* ===== TOGGLE CATEGORY ===== */
function toggleCategory(id) {
  categories = categories.map(cat => {
    if (cat.id === id) {
      cat.active = !cat.active;
      output.innerHTML =
        `Category <strong>${cat.name}</strong> is now
         <strong>${cat.active ? "Active" : "Inactive"}</strong>.`;
    }
    return cat;
  });
  renderCategories(categories);
}

/* ===== DELETE CATEGORY ===== */
function deleteCategory(id) {
  const cat = categories.find(c => c.id === id);
  if (confirm(`Delete category ${cat.name}?`)) {
    categories = categories.filter(c => c.id !== id);
    output.innerHTML =
      `Category <strong>${cat.name}</strong> deleted.`;
    renderCategories(categories);
  }
}

/* ===== SEARCH ===== */
document.getElementById("searchCategory").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  const filtered = categories.filter(cat =>
    cat.name.toLowerCase().includes(value)
  );
  renderCategories(filtered);
});
