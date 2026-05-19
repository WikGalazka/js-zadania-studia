const shoppingList = [
  { name: "chleb", quantity: 2, urgent: true, category: "pieczywo" },
  { name: "mleko", quantity: 1, urgent: false, category: "nabial" },
  { name: "jajka", quantity: 10, urgent: true, category: "nabial" },
  { name: "makaron", quantity: 3, urgent: false, category: "produkty suche" },
  { name: "pomidory", quantity: 6, urgent: true, category: "warzywa" }
];

const productDescriptions = shoppingList.map(item => `${item.quantity} x ${item.name} (${item.category})`);
const urgentProducts = shoppingList.filter(item => item.urgent);
const upperCaseNames = shoppingList.map(item => item.name.toUpperCase());
const urgentNames = urgentProducts.map(item => item.name);

console.log("Pelna lista zakupow:");
productDescriptions.forEach(description => console.log(description));
console.log(`Liczba pilnych produktow: ${urgentProducts.length}`);
console.log("Pilne produkty:", urgentNames);
console.log("Nazwy wielkimi literami:", upperCaseNames);
console.log("Komentarz: dziala filtrowanie i mapowanie listy; rozszerzylem produkty o kategorie; najtrudniejsze bylo zachowanie oryginalnej tablicy bez zmian.");
