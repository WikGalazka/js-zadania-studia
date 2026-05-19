async function loadWeather(latitude = 50.29, longitude = 19.10) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Blad HTTP: ${response.status}`);
    }

    const data = await response.json();
    const temperature = data.current.temperature_2m;
    const windSpeed = data.current.wind_speed_10m;

    console.log(`Pogoda dla ${latitude}, ${longitude}`);
    console.log(`Temperatura: ${temperature} ${data.current_units.temperature_2m}`);
    console.log(`Predkosc wiatru: ${windSpeed} ${data.current_units.wind_speed_10m}`);
    console.log("Komentarz: dziala pobieranie danych z API; rozszerzylem funkcje o parametry wspolrzednych; najtrudniejsze bylo poprawne odczytanie pol z odpowiedzi JSON.");
  } catch (error) {
    console.log("Nie udalo sie pobrac pogody:", error instanceof Error ? error.message : error);
  }
}

await loadWeather();
