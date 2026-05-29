const darkToggle = document.getElementById("darkToggle");
if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
}

let currentPage = 1;
const pages = document.querySelectorAll(".page");
const searchBar = document.getElementById("searchBar");
const noResults = document.getElementById("noResults");

function getVisiblePages() {
  return Array.from(pages).filter((page) => !page.hidden);
}

function showPage(pageNumber) {
  const visiblePages = getVisiblePages();

  if (visiblePages.length === 0) {
    pages.forEach((page) => page.classList.remove("active"));
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;
  pages.forEach((page) => page.classList.remove("active"));

  const targetPage = visiblePages[pageNumber - 1] || visiblePages[0];
  targetPage.classList.add("active");
  currentPage = visiblePages.indexOf(targetPage) + 1;
}

function applySearch() {
  const query = searchBar.value.trim().toLowerCase();

  pages.forEach((page) => {
    const pageText = page.textContent.toLowerCase();
    page.hidden = query !== "" && !pageText.includes(query);
  });

  const visiblePages = getVisiblePages();
  if (visiblePages.length === 0) {
    pages.forEach((page) => page.classList.remove("active"));
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;
  showPage(1);
}

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    const visiblePages = getVisiblePages();
    if (visiblePages.length === 0) return;
    currentPage = currentPage < visiblePages.length ? currentPage + 1 : 1;
    showPage(currentPage);
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    const visiblePages = getVisiblePages();
    if (visiblePages.length === 0) return;
    currentPage = currentPage > 1 ? currentPage - 1 : visiblePages.length;
    showPage(currentPage);
  });
}

if (searchBar) {
  searchBar.addEventListener("input", applySearch);
}

showPage(currentPage);
