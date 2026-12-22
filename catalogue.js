const search = document.getElementById("tool-search");
const count = document.getElementById("search-count");
const rows = [...document.querySelectorAll(".catalogue-stage tbody tr")];
const sections = [...document.querySelectorAll(".catalogue-stage")];

function filterCatalogue() {
  const query = search.value.trim().toLocaleLowerCase();
  let visible = 0;
  for (const row of rows) {
    row.hidden = !row.textContent.toLocaleLowerCase().includes(query);
    if (!row.hidden) visible++;
  }
  for (const section of sections) {
    section.hidden = !section.querySelector("tbody tr:not([hidden])");
  }
  count.textContent = `${visible} of ${rows.length} stage roles shown`;
}

search.addEventListener("input", filterCatalogue);
filterCatalogue();

