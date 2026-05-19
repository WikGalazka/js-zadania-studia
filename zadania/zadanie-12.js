const contacts = [
  { name: "Anna Nowak", phone: "500-100-200", city: "Katowice", favorite: true },
  { name: "Piotr Lis", phone: "501-300-700", city: "Sosnowiec", favorite: false },
  { name: "Ola Marek", phone: "502-400-900", city: "Katowice", favorite: true },
  { name: "Jan Kowal", phone: "503-800-111", city: "Gliwice", favorite: false }
];

function findByCity(contactList, city) {
  return contactList.filter(contact => contact.city.toLowerCase() === city.toLowerCase());
}

function findFavorites(contactList) {
  return contactList.filter(contact => contact.favorite);
}

function searchByName(contactList, query) {
  return contactList.filter(contact => contact.name.toLowerCase().includes(query.toLowerCase()));
}

function formatContacts(contactList) {
  return contactList.map(contact => `${contact.name} - ${contact.phone}`);
}

console.log("Kontakty z Katowic:", formatContacts(findByCity(contacts, "Katowice")));
console.log("Kontakty ulubione:", formatContacts(findFavorites(contacts)));
console.log("Wyszukiwanie po nazwie 'an':", formatContacts(searchByName(contacts, "an")));
console.log("Komentarz: dzialaja funkcje filtrowania i formatowania; rozszerzylem je o szukanie po fragmencie nazwy; najtrudniejsze bylo ignorowanie wielkosci liter.");
