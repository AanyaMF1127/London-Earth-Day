document.querySelectorAll(".site-search").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const input = form.querySelector('input[type="search"]');
    const status = form.querySelector(".search-status");
    const term = input.value.trim();

    if (!term) {
      status.textContent = "Type a word to search this page.";
      return;
    }

    if (window.find && window.find(term, false, false, true)) {
      status.textContent = `Found "${term}" on this page.`;
    } else {
      status.textContent = `"${term}" was not found on this page.`;
    }
  });
});