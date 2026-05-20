function getCompletedCount() {
  return state.animals.filter((animal) => animal.done).length;
}

function getStatusBadge(animal) {
  const badgeClass = animal.done
    ? "bg-zoo-100 text-zoo-800 ring-zoo-200"
    : "bg-amber-100 text-amber-800 ring-amber-200";

  const badgeText = animal.done ? "✓ Done" : "⏳ Pending";

  return `<span class="inline-flex rounded-full px-3 py-1 text-xs font-extrabold ring-1 ${badgeClass}">${badgeText}</span>`;
}

function getActionButton(animal) {
  const text = animal.done ? "Undo" : "Complete";

  return `
    <button
      class="rounded-xl bg-zoo-700 px-4 py-2 text-sm font-extrabold text-white shadow-lg shadow-zoo-900/10 transition hover:bg-zoo-800 active:scale-[0.98]"
      onclick="toggleAnimalStatus(${animal.id})"
    >
      ${text}
    </button>
  `;
}

function updateProgress() {
  const completed = getCompletedCount();
  const total = state.animals.length;
  const percentage = total === 0 ? 0 : (completed / total) * 100;

  const progressCount = document.querySelector("#progressCount");
  const scheduleProgress = document.querySelector("#scheduleProgress");
  const progressFill = document.querySelector("#progressFill");

  if (progressCount) {
    progressCount.textContent = `${completed} / ${total}`;
  }

  if (scheduleProgress) {
    scheduleProgress.textContent = `${completed} / ${total}`;
  }

  if (progressFill) {
    progressFill.style.width = `${percentage}%`;
  }
}

function renderAnimals() {
  const animalGrid = document.querySelector("#animalGrid");

  if (!animalGrid) {
    return;
  }

  animalGrid.innerHTML = state.animals.map((animal) => {
    return `
      <article class="group overflow-hidden rounded-3xl border border-zoo-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <div class="relative grid h-44 place-items-center overflow-hidden bg-gradient-to-br from-zoo-100 via-white to-zoo-50">
          <div class="absolute right-4 top-4">${getStatusBadge(animal)}</div>
          <div class="text-7xl transition duration-300 group-hover:scale-110">${animal.emoji}</div>
        </div>

        <div class="p-5">
          <h3 class="text-xl font-extrabold text-zoo-900">${animal.name}</h3>
          <p class="mt-1 text-sm text-slate-500">${animal.species}</p>

          <div class="mt-5 grid gap-3 text-sm text-slate-700">
            <div class="flex items-center gap-3 rounded-2xl bg-zoo-50 px-3 py-2">
              <span>🏠</span>
              <span>${animal.habitat}</span>
            </div>
            <div class="flex items-center gap-3 rounded-2xl bg-zoo-50 px-3 py-2">
              <span>🌡️</span>
              <span>${animal.temperature}</span>
            </div>
            <div class="flex items-start gap-3 rounded-2xl bg-zoo-50 px-3 py-2">
              <span>🍽️</span>
              <span>${animal.foods.join(", ")}</span>
            </div>
          </div>

          <div class="mt-5">
            ${getActionButton(animal)}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderHabitats() {
  const habitatGrid = document.querySelector("#habitatGrid");

  if (!habitatGrid) {
    return;
  }

  habitatGrid.innerHTML = state.habitats.map((habitat) => {
    const habitatAnimals = state.animals.filter((animal) => animal.habitat === habitat.name);

    return `
      <article class="overflow-hidden rounded-3xl border border-zoo-100 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-2xl">
        <div class="flex items-start justify-between gap-4">
          <div class="flex items-center gap-4">
            <div class="grid h-14 w-14 place-items-center rounded-2xl bg-zoo-100 text-3xl">${habitat.icon}</div>
            <div>
              <h3 class="text-xl font-extrabold text-zoo-900">${habitat.name}</h3>
              <p class="mt-1 text-sm font-bold text-zoo-700">🌡️ ${habitat.temperature}</p>
            </div>
          </div>

          <span class="rounded-full bg-zoo-100 px-3 py-1 text-xs font-extrabold text-zoo-800 ring-1 ring-zoo-200">
            ${habitatAnimals.length} animals
          </span>
        </div>

        <p class="mt-5 text-sm leading-6 text-slate-600">${habitat.description}</p>

        <div class="mt-5 flex flex-wrap gap-2">
          ${habitatAnimals.map((animal) => `
            <span class="rounded-full bg-zoo-50 px-3 py-2 text-sm font-bold text-zoo-800 ring-1 ring-zoo-100">
              ${animal.emoji} ${animal.name}
            </span>
          `).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function renderSchedule() {
  const scheduleBody = document.querySelector("#scheduleBody");

  if (!scheduleBody) {
    return;
  }

  scheduleBody.innerHTML = state.schedules.map((schedule) => {
    const animal = state.animals.find((item) => item.id === schedule.animalId);

    if (!animal) {
      return "";
    }

    return `
      <tr class="transition hover:bg-zoo-50">
        <td class="px-5 py-4 font-bold text-zoo-900">${animal.emoji} ${animal.name}</td>
        <td class="px-5 py-4 text-slate-700">${schedule.task}</td>
        <td class="px-5 py-4 text-slate-700">${schedule.time}</td>
        <td class="px-5 py-4 text-slate-700">${schedule.keeper}</td>
        <td class="px-5 py-4">${getStatusBadge(animal)}</td>
        <td class="px-5 py-4">${getActionButton(animal)}</td>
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
  const animal = state.animals.find((item) => item.id === id);

  if (!animal) {
    return;
  }

  animal.done = !animal.done;
  saveState(state);
  renderAll();
}
