function sectionNavigation() {
  let navbarList = document.querySelectorAll(".navbar-list li");
  let allSections = document.querySelectorAll("[data-id]");

  let activeBtn = document.querySelector(".navbar-list li.active");

  if (activeBtn) {
    let activeSection = document.querySelector(`[data-id="${activeBtn.id}"]`);

    if (activeSection) {
      activeSection.style.display = "flex";
    } else {
      activeSection.style.display = "none";
    }
  }
  navbarList.forEach((btn) => {
    btn.addEventListener("click", () => {
      allSections.forEach((section) => {
        section.style.display = "none";
      });

      let section = document.querySelector(`[data-id="${btn.id}"]`);

      if (section) {
        section.style.display = "flex";
      }
    });
  });
}

export { sectionNavigation };
