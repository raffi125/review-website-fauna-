const STORAGE_KEY = "faunaInTheZooState";

const defaultState = {
  animals: [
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
  ],
  habitats: [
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
  ],
  schedules: [
    { animalId: 1, task: "Feeding", time: "08:00 AM", keeper: "John Doe" },
    { animalId: 2, task: "Health Check", time: "09:30 AM", keeper: "Jane Smith" },
    { animalId: 3, task: "Feeding", time: "10:00 AM", keeper: "Mike Johnson" },
    { animalId: 4, task: "Habitat Cleaning", time: "11:00 AM", keeper: "Sarah Lee" },
    { animalId: 5, task: "Exercise", time: "02:00 PM", keeper: "Tom Wilson" },
    { animalId: 6, task: "Feeding", time: "03:00 PM", keeper: "Emily Brown" },
  ],
};

function loadState() {
  const savedState = localStorage.getItem(STORAGE_KEY);

  if (!savedState) {
    return structuredClone(defaultState);
  }

  try {
    return JSON.parse(savedState);
  } catch (error) {
    console.warn("State rusak, fallback ke defaultState.", error);
    return structuredClone(defaultState);
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const state = loadState();
