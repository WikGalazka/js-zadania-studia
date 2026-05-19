const user = {
  firstName: "Wiktor",
  lastName: "Galazka",
  city: "Sosnowiec",
  age: 22,
  fieldOfStudy: "informatyka",
  favoriteLanguage: "JavaScript"
};

const fullName = `${user.firstName} ${user.lastName}`;
const adultMessage = user.age >= 18 ? "uzytkownik jest pelnoletni" : "uzytkownik nie jest pelnoletni";

console.log(`Pelne imie i nazwisko: ${fullName}`);
console.log(`${user.firstName} mieszka w miescie ${user.city} i studiuje kierunek: ${user.fieldOfStudy}.`);
console.log(`Wiek: ${user.age} lat, wiec ${adultMessage}.`);
console.log(`Wlasne rozszerzenie: ulubiony jezyk programowania to ${user.favoriteLanguage}.`);
console.log("Komentarz: dziala budowanie opisu profilu; rozszerzylem dane o ulubiony jezyk; najtrudniejsze bylo ulozenie czytelnych komunikatow.");
