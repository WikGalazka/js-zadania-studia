const schedule = [
  { day: "poniedzialek", subject: "Programowanie", room: "A12", online: false },
  { day: "wtorek", subject: "Bazy danych", room: "online", online: true },
  { day: "czwartek", subject: "Grafika", room: "B03", online: false },
  { day: "piatek", subject: "UX", room: "online", online: true },
  { day: "poniedzialek", subject: "Matematyka", room: "C02", online: false }
];

function getClassesForDay(classes, day) {
  return classes.filter(item => item.day === day);
}

function formatClasses(classes) {
  return classes.map(item => {
    const mode = item.online ? "online" : "stacjonarne";
    return `${item.subject} - sala: ${item.room} - tryb: ${mode}`;
  });
}

function getClassesByMode(classes, online) {
  return classes.filter(item => item.online === online);
}

const selectedDay = "poniedzialek";
const mondayClasses = getClassesForDay(schedule, selectedDay);
const onlineClasses = getClassesByMode(schedule, true);
const stationaryClasses = getClassesByMode(schedule, false);

console.log(`Liczba wszystkich zajec w tygodniu: ${schedule.length}`);
console.log(`Zajecia na dzien: ${selectedDay}`);
console.log(formatClasses(mondayClasses));
console.log(`Wlasne rozszerzenie - zajecia online: ${onlineClasses.length}`);
console.log(`Wlasne rozszerzenie - zajecia stacjonarne: ${stationaryClasses.length}`);
console.log("Komentarz: dziala filtrowanie planu po dniu i trybie; rozszerzylem plan o podzial online/stacjonarne; najtrudniejsze bylo zbudowanie czytelnego opisu zajec.");
