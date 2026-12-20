// Copy-to-clipboard for the BibTeX blocks on the writing pages.
document.querySelectorAll(".copy[data-copy]").forEach((button) => {
  const label = button.querySelector("span");
  const icon = button.querySelector("use");

  button.addEventListener("click", async () => {
    const source = document.getElementById(button.dataset.copy);
    if (!source) return;
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      label.textContent = "Copied";
      icon.setAttribute("href", "#i-check");
    } catch {
      label.textContent = "Select and copy";
    }
    setTimeout(() => {
      label.textContent = "Copy";
      icon.setAttribute("href", "#i-copy");
    }, 1800);
  });
});
