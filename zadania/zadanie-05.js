const tasks = ["zajecia", "zakupy", "trening"];

function createDayPlan(name, dayTasks = ["odpoczynek", "powtorka materialu"]) {
  const numberedTasks = dayTasks.map((task, index) => `${index + 1}. ${task}`);
  return `Plan dnia dla ${name}: ${numberedTasks.join(", ")}. Liczba zadan: ${dayTasks.length}.`;
}

console.log(createDayPlan("Wiktor", tasks));
console.log(createDayPlan("Anna", ["projekt", "spacer", "nauka JS", "sen"]));
console.log(createDayPlan("Piotr"));
console.log("Komentarz: dziala funkcja z return i parametrem domyslnym; rozszerzylem plan o numerowanie; najtrudniejsze bylo ladne polaczenie listy w jeden tekst.");
