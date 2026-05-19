const cart = [
  { name: "Chleb", price: 4.5, quantity: 2, category: "pieczywo" },
  { name: "Ser", price: 9.9, quantity: 1, category: "nabial" },
  { name: "Sok", price: 6.2, quantity: 3, category: "napoje" },
  { name: "Kawa", price: 18.5, quantity: 1, category: "napoje" }
];

const discountThreshold = 30;
const discountPercent = 10;

const cartItems = cart.map(item => ({
  ...item,
  lineTotal: item.price * item.quantity,
  description: `${item.quantity} x ${item.name}`
}));

const totalBeforeDiscount = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);
const hasDiscount = totalBeforeDiscount > discountThreshold;
const discountValue = hasDiscount ? totalBeforeDiscount * discountPercent / 100 : 0;
const totalAfterDiscount = totalBeforeDiscount - discountValue;
const drinksCount = cart.filter(item => item.category === "napoje").length;

console.log("Pozycje koszyka:", cartItems.map(item => `${item.description} = ${item.lineTotal.toFixed(2)} zl`));
console.log(`Suma przed rabatem: ${totalBeforeDiscount.toFixed(2)} zl`);
console.log(`Rabat: ${discountValue.toFixed(2)} zl`);
console.log(`Suma po rabacie: ${totalAfterDiscount.toFixed(2)} zl`);
console.log(`Wlasne rozszerzenie - liczba pozycji z kategorii napoje: ${drinksCount}`);
console.log("Komentarz: dziala liczenie koszyka; rozszerzylem dane o kategorie; najtrudniejsze bylo rozdzielenie sumy przed i po rabacie.");
