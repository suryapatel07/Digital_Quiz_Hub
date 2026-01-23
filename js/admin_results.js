/* ===== SAMPLE RESULT DATA ===== */
let results = [
  { id: 1, user: "Rahul Sharma", quiz: "Python Basics", score: 85 },
  { id: 2, user: "Anita Verma", quiz: "Logical Reasoning", score: 72 },
  { id: 3, user: "Suresh Kumar", quiz: "SQL Fundamentals", score: 45 },
  { id: 4, user: "Pooja Singh", quiz: "Python Basics", score: 91 }
];

const resultTable = document.getElementById("resultTable");
const output = document.getElementById("resultOutput");

/* ===== RENDER RESULTS ===== */
function renderResults(data) {
  resultTable.innerHTML = "";
  data.forEach((res, index) => {
    const pass = res.score >= 50;

    resultTable.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${res.user}</td>
        <td>${res.quiz}</td>
        <td>${res.score}%</td>
        <td>
          <span class="badge ${pass ? "badge-pass" : "badge-fail"}">
            ${pass ? "Pass" : "Fail"}
          </span>
        </td>
      </tr>
    `;
  });
}

renderResults(results);

/* ===== SEARCH RESULTS ===== */
document.getElementById("searchResult").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  const filtered = results.filter(r =>
    r.user.toLowerCase().includes(value) ||
    r.quiz.toLowerCase().includes(value)
  );
  renderResults(filtered);
});
