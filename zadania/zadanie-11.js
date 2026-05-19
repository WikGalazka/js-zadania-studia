const tripCosts = [
  { label: "nocleg", amount: 420, paidBy: "Anna" },
  { label: "paliwo", amount: 260, paidBy: "Piotr" },
  { label: "jedzenie", amount: 180, paidBy: "Anna" },
  { label: "bilety", amount: 140, paidBy: "Ola" },
  { label: "parking", amount: 60, paidBy: "Piotr" }
];

const totalCost = tripCosts.reduce((sum, cost) => sum + cost.amount, 0);
const paidByPerson = tripCosts.reduce((summary, cost) => {
  return {
    ...summary,
    [cost.paidBy]: (summary[cost.paidBy] ?? 0) + cost.amount
  };
}, {});

const people = Object.keys(paidByPerson);
const topPayer = people.reduce((bestPerson, person) =>
  paidByPerson[person] > paidByPerson[bestPerson] ? person : bestPerson
);
const equalShare = totalCost / people.length;
const settlements = people.map(person => {
  const balance = paidByPerson[person] - equalShare;
  const action = balance >= 0 ? "powinien otrzymac" : "powinien oddac";
  return `${person}: ${action} ${Math.abs(balance).toFixed(2)} zl`;
});

console.log(`Calkowity koszt wyjazdu: ${totalCost.toFixed(2)} zl`);
console.log("Wydatki per osoba:", paidByPerson);
console.log(`Najwiecej zaplacil/a: ${topPayer}`);
console.log(`Rowny udzial na osobe: ${equalShare.toFixed(2)} zl`);
console.log("Rozliczenie:", settlements);
console.log("Komentarz: dziala agregacja kosztow; rozszerzylem wynik o rozliczenie po rowno; najtrudniejsze bylo policzenie salda kazdej osoby.");
