const activities = [
  { type: "bieg", minutes: 35, calories: 320 },
  { type: "rower", minutes: 50, calories: 410 },
  { type: "spacer", minutes: 20, calories: 90 },
  { type: "silownia", minutes: 60, calories: 450 }
];

const totalMinutes = activities.reduce((sum, activity) => sum + activity.minutes, 0);
const totalCalories = activities.reduce((sum, activity) => sum + activity.calories, 0);
const longActivities = activities.filter(activity => activity.minutes > 30);
const mostCaloricActivity = activities.reduce((best, activity) =>
  activity.calories > best.calories ? activity : best
);

console.log(`Laczny czas aktywnosci: ${totalMinutes} minut.`);
console.log(`Laczna liczba spalonych kalorii: ${totalCalories} kcal.`);
console.log(`Aktywnosci dluzsze niz 30 minut: ${longActivities.length}.`);
console.log("Lista dluzszych aktywnosci:", longActivities.map(activity => activity.type));
console.log(`Wlasne rozszerzenie - najbardziej kaloryczny trening: ${mostCaloricActivity.type}, ${mostCaloricActivity.calories} kcal.`);
console.log("Komentarz: dziala raport treningowy; rozszerzylem go o najbardziej kaloryczny trening; najtrudniejsze bylo uzycie reduce do wyboru jednego obiektu.");
