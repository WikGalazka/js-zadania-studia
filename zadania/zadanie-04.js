const hasLaptop = true;
const hasCharger = false;
const hasNotebook = true;
const hasStudentCard = true;
const dayType = "laboratorium";

const hasBasicSet = hasLaptop && hasNotebook && hasStudentCard;

if (hasBasicSet && (dayType !== "laboratorium" || hasCharger)) {
  console.log("Student jest gotowy na zajecia.");
} else {
  console.log("Student powinien jeszcze sprawdzic plecak.");
}

const readyStatus = hasBasicSet ? "gotowy podstawowo" : "niegotowy";
console.log(`Status: ${readyStatus}`);

!hasCharger && console.log("Ostrzezenie: brakuje ladowarki.");

const dayMessage = dayType === "laboratorium"
  ? "Na laboratorium laptop i ladowarka sa szczegolnie wazne."
  : "Na wyklad najwazniejsze sa notatki i legitymacja.";

console.log(dayMessage);
console.log(`Wlasne rozszerzenie: legitymacja ${hasStudentCard ? "jest" : "nie jest"} w plecaku.`);
console.log("Komentarz: dzialaja warunki gotowosci; rozszerzylem sprawdzanie o legitymacje; najtrudniejsze bylo polaczenie wymagan dla laboratorium.");
