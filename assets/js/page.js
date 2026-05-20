const navToggle = document.querySelector("#navToggle");
const navMenu = document.querySelector("#navMenu");
const currentPage = window.location.pathname.split("/").pop();

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("hidden");
  });
}

document.querySelectorAll(".nav-item").forEach((item) => {
  const href = item.getAttribute("href");

  if (href === currentPage) {
    item.classList.add("bg-white/15");
  }
});

const animalForm = document.querySelector("#animalForm");

if (animalForm) {
  animalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const selectedFoods = Array.from(animalForm.querySelectorAll("input[type='checkbox']:checked"))
      .map((checkbox) => checkbox.value);

    const newAnimal = {
      id: Date.now(),
      name: document.querySelector("#animalName").value,
      species: document.querySelector("#species").value,
      habitat: document.querySelector("#habitatSelect").value,
      temperature: document.querySelector("#temperature").value,
      foods: selectedFoods.length > 0 ? selectedFoods : ["Not set"],
      done: false,
      emoji: "🐾",
    };

    state.animals.push(newAnimal);
    state.schedules.push({
      animalId: newAnimal.id,
      task: "Feeding",
      time: "04:00 PM",
      keeper: "New Keeper",
    });

    saveState(state);
    animalForm.reset();
    window.location.href = "dashboard.html";
  });
}

renderAll();
