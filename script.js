const headers = document.querySelectorAll(".accordion-header");

headers.forEach((header) => {
  header.addEventListener("click", () => {
    const currentItem = header.parentElement;

    // Check if this specific item is already open
    const isOpen = currentItem.classList.contains("active");

    // 1. Close all open items (Exclusive behavior)
    document.querySelectorAll(".accordion-item").forEach((item) => {
      item.classList.remove("active");
    });

    // 2. If the clicked item wasn't open, open it now
    if (!isOpen) {
      currentItem.classList.add("active");
    }
  });
});
