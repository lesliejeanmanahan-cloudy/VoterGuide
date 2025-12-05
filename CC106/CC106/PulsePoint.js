document.addEventListener("DOMContentLoaded", function () {
  // Kunin lahat ng top nav links
  const topNavLinks = document.querySelectorAll(".nav-links .nav-link");

  // Kunin ang current page filename
  const currentPage = window.location.pathname.split("/").pop();

  // Loop sa links para lagyan ng active-link
  topNavLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // Top nav active link
  const topNavLinks = document.querySelectorAll(".nav-links .nav-link");
  const currentPage = window.location.pathname.split("/").pop();

  topNavLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });

  // Custom dropdown (for multiple dropdowns)
  const triggers = document.querySelectorAll(".custom-select-trigger");

  triggers.forEach(trigger => {
    const wrapper = trigger.closest(".custom-select-wrapper");
    const options = wrapper.querySelector(".custom-options");
    const customOptions = options.querySelectorAll(".custom-option");

    // Toggle dropdown
    trigger.addEventListener("click", () => {
      options.style.display = options.style.display === "block" ? "none" : "block";
    });

    // Select option
    customOptions.forEach(option => {
      option.addEventListener("click", () => {
        trigger.textContent = option.textContent;
        options.style.display = "none";
      });
    });

    // Close dropdown if click outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".custom-select-wrapper")) {
        options.style.display = "none";
      }
    });
  });
});
