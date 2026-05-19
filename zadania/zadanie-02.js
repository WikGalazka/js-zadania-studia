const expenses = [18.5, 42, 9.99, 27, 61.3, 15, 33.5, 24.8];

const total = expenses.reduce((sum, expense) => sum + expense, 0);
const average = total / expenses.length;
const maxExpense = Math.max(...expenses);
const expensiveLimit = 40;
const expensiveDays = expenses.filter(expense => expense > expensiveLimit).length;

console.log(`Suma wydatkow: ${total.toFixed(2)} zl`);
console.log(`Sredni wydatek: ${average.toFixed(2)} zl`);
console.log(`Najwiekszy wydatek: ${maxExpense.toFixed(2)} zl`);
console.log(`Wydatki powyzej ${expensiveLimit} zl: ${expensiveDays}`);
console.log("Komentarz: dziala raport budzetu; rozszerzylem go o liczbe drogich dni; najtrudniejsze bylo zaokraglenie wyniku sredniej.");
