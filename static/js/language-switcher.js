// Close the language menu when clicking outside.
document.addEventListener("click", function (event) {
  document
    .querySelectorAll(".language-switcher[open]")
    .forEach(function (menu) {
      if (!menu.contains(event.target)) {
        menu.removeAttribute("open");
      }
    });
});

// Close the language menu when pressing Escape.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    document
      .querySelectorAll(".language-switcher[open]")
      .forEach(function (menu) {
        menu.removeAttribute("open");
      });
  }
});
