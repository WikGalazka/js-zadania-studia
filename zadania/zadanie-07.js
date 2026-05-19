const repairs = [
  { id: 1, client: "Anna", device: "laptop", status: "nowe", priority: "wysoki" },
  { id: 2, client: "Piotr", device: "telefon", status: "w trakcie", priority: "sredni" },
  { id: 3, client: "Ola", device: "tablet", status: "zakonczone", priority: "niski" },
  { id: 4, client: "Marek", device: "monitor", status: "nowe", priority: "sredni" }
];

const searchedId = 1;
const foundRepair = repairs.find(repair => repair.id === searchedId);
const updatedRepairs = repairs.map(repair =>
  repair.id === searchedId ? { ...repair, status: "w trakcie" } : repair
);
const inProgressCount = updatedRepairs.filter(repair => repair.status === "w trakcie").length;
const highPriorityCount = updatedRepairs.filter(repair => repair.priority === "wysoki").length;

console.log("Znalezione zgloszenie:", foundRepair);
console.log("Oryginalna tablica:", repairs);
console.log("Zaktualizowana tablica:", updatedRepairs);
console.log(`Liczba zgloszen w trakcie: ${inProgressCount}`);
console.log(`Wlasne rozszerzenie - zgloszenia o wysokim priorytecie: ${highPriorityCount}`);
console.log("Komentarz: dziala find oraz niemutowalna aktualizacja; rozszerzylem rekordy o priorytet; najtrudniejsze bylo pokazanie roznicy miedzy tablicami.");
