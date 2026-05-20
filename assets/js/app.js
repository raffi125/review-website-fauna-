const animals = [
  {
    id: 1,
    name: "Simba",
    species: "African Lion",
    habitat: "Savanna",
    temperature: "20-30°C",
    foods: ["Meat", "Beef", "Chicken"],
    done: false,
    emoji: "🦁",
  },
  {
    id: 2,
    name: "Dumbo",
    species: "African Elephant",
    habitat: "Savanna",
    temperature: "18-28°C",
    foods: ["Hay", "Fruits", "Vegetables"],
    done: true,
    emoji: "🐘",
  },
  {
    id: 3,
    name: "Geoffrey",
    species: "Reticulated Giraffe",
    habitat: "Savanna",
    temperature: "22-28°C",
    foods: ["Leaves", "Branches", "Acacia"],
    done: false,
    emoji: "🦒",
  },
  {
    id: 4,
    name: "Bamboo",
    species: "Giant Panda",
    habitat: "Bamboo Forest",
    temperature: "10-20°C",
    foods: ["Bamboo", "Fruits", "Fish"],
    done: true,
    emoji: "🐼",
  },
  {
    id: 5,
    name: "Rajah",
    species: "Bengal Tiger",
    habitat: "Rainforest",
    temperature: "20-30°C",
    foods: ["Meat", "Deer", "Wild Boar"],
    done: false,
    emoji: "🐯",
  },
  {
    id: 6,
    name: "Skipper",
    species: "Emperor Penguin",
    habitat: "Arctic Zone",
    temperature: "-5-5°C",
    foods: ["Fish", "Squid", "Krill"],
    done: true,
    emoji: "🐧",
  },
];

const habitats = [
  {
    name: "Savanna",
    icon: "🌾",
    temperature: "18-30°C",
    description: "Open grasslands with scattered trees, mimicking the African plains.",
  },
  {
    name: "Rainforest",
    icon: "🌴",
    temperature: "20-30°C",
    description: "Dense tropical vegetation with high humidity and rainfall.",
  },
  {
    name: "Bamboo Forest",
    icon: "🎋",
    temperature: "10-20°C",
    description: "Cool temperate forest dominated by bamboo plants.",
  },
  {
    name: "Arctic Zone",
    icon: "❄️",
    temperature: "-5-5°C",
    description: "Cold climate zone with ice and frozen environments.",
  },
];

const schedules = [
  { animalId: 1, task: "Feeding", time: "08:00 AM", keeper: "John Doe" },
  { animalId: 2, task: "Health Check", time: "09:30 AM", keeper: "Jane Smith" },
  { animalId: 3, task: "Feeding", time: "10:00 AM", keeper: "Mike Johnson" },
  { animalId: 4, task: "Habitat Cleaning", time: "11:00 AM", keeper: "Sarah Lee" },
  { animalId: 5, task: "Exercise", time: "02:00 PM", keeper: "Tom Wilson" },
  { animalId: 6, task: "Feeding", time: "03:00 PM", keeper: "Emily Brown" },
];

const loginPage = document.querySelector("#loginPage");
const appPage = document.querySelector("#appPage");
const loginForm = document.querySelector("#loginForm");
const logoutButton = document.querySelector("#logoutButton");
const navLinks = document.querySelectorAll(".nav-link");
const navMenu = document.querySelector("#navMenu");
const navToggle = document.querySelector("#navToggle");

const animalGrid = document.querySelector("#animalGrid");
const habitatGrid = document.querySelector("#habitatGrid");
const scheduleBody = document.querySelector("#scheduleBody");
const animalForm = document.querySelector("#animalForm");

function getCompletedCount() {
  return animals.filter((animal) => animal.done).length;
}

function updateProgress() {
  const completed = getCompletedCount();
  const total = animals.length;
  const percentage = total === 0 ? 0 : (completed / total) * 100;

  document.querySelector("#progressCount").textContent = `${completed} / ${total}`;
  document.querySelector("#scheduleProgress").textContent = `${completed} / ${total}`;
  document.querySelector("#progressFill").style.width = `${percentage}%`;
}

function renderAnimals() {
  animalGrid.innerHTML = animals.map((animal) => {
    const statusClass = animal.done ? "badge-done" : "badge-pending";
    const statusText = animal.done ? "✓ Done" : "⏳ Pending";

    return `
      <article class="animal-card">
        <div class="animal-image">${animal.emoji}</div>
        <div class="animal-content">
          <div class="card-top">
            <div>
              <h3>${animal.name}</h3>
              <div class="species">${animal.species}</div>
            </div>
            <span class="badge ${statusClass}">${statusText}</span>
          </div>

          <div class="info-list">
            <div>🏠 ${animal.habitat}</div>
            <div>🌡️ ${animal.temperature}</div>
            <div>🍽️ ${animal.foods.join(", ")}</div>
          </div>

          <button class="status-button" onclick="toggleAnimalStatus(${animal.id})">
            ${animal.done ? "Undo" : "Complete"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function renderHabitats() {
  habitatGrid.innerHTML = habitats.map((habitat) => {
    const habitatAnimals = animals.filter((animal) => animal.habitat === habitat.name);

    return `
      <article class="habitat-card">
        <div class="habitat-header">
          <h3>${habitat.icon} ${habitat.name}</h3>
          <span class="badge badge-done">${habitatAnimals.length} animals</span>
        </div>

        <p>🌡️ ${habitat.temperature}</p>
        <p class="muted">${habitat.description}</p>

        <div class="animal-tags">
          ${habitatAnimals.map((animal) => `<span>${animal.name}</span>`).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function renderSchedule() {
  scheduleBody.innerHTML = schedules.map((schedule) => {
    const animal = animals.find((item) => item.id === schedule.animalId);
    const statusClass = animal.done ? "badge-done" : "badge-pending";
    const statusText = animal.done ? "✓ Done" : "⏳ Pending";

    return `
      <tr>
        <td>${animal.emoji} ${animal.name}</td>
        <td>${schedule.task}</td>
        <td>${schedule.time}</td>
        <td>${schedule.keeper}</td>
        <td><span class="badge ${statusClass}">${statusText}</span></td>
        <td>
          <button class="status-button" onclick="toggleAnimalStatus(${animal.id})">
            ${animal.done ? "Undo" : "Complete"}
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

function renderAll() {
  updateProgress();
  renderAnimals();
  renderHabitats();
  renderSchedule();
}

function toggleAnimalStatus(id) {
  const animal = animals.find((item) => item.id === id);

  if (!animal) {
    return;
  }

  animal.done = !animal.done;
  renderAll();
}

function switchPage(pageId) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active-page");
  });

  document.querySelector(`#${pageId}`).classList.add("active-page");

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  navMenu.classList.remove("open");
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  loginPage.classList.add("hidden");
  appPage.classList.remove("hidden");
});

logoutButton.addEventListener("click", () => {
  appPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
  loginForm.reset();
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => switchPage(link.dataset.page));
});

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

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

  animals.push(newAnimal);
  schedules.push({
    animalId: newAnimal.id,
    task: "Feeding",
    time: "04:00 PM",
    keeper: "New Keeper",
  });

  animalForm.reset();
  renderAll();
  switchPage("dashboard");
});

renderAll();
