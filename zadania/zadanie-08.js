const grades = [3.0, 4.0, 5.0, 3.5, 4.5];
const passLimit = 3.0;

function getGradeLabel(average) {
  if (average >= 4.75) return "bardzo dobry";
  if (average >= 4.0) return "dobry";
  if (average >= 3.0) return "dostateczny";
  return "do poprawy";
}

function summarizeGrades(studentGrades) {
  const sum = studentGrades.reduce((total, grade) => total + grade, 0);
  const average = sum / studentGrades.length;
  const status = average >= passLimit ? "zaliczone" : "niezaliczone";

  return {
    average: Number(average.toFixed(2)),
    status,
    label: getGradeLabel(average),
    gradesCount: studentGrades.length
  };
}

const result = summarizeGrades(grades);

console.log("Wynik studenta:", result);
console.log(`Srednia ${result.average} oznacza status: ${result.status}.`);
console.log(`Wlasne rozszerzenie - klasyfikacja: ${result.label}.`);
console.log("Komentarz: dziala funkcja zwracajaca obiekt; rozszerzylem wynik o klasyfikacje opisowa; najtrudniejsze bylo dobranie progow ocen.");
