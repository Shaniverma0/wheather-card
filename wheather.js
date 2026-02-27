
const apiKey = '8ec8f4ed633bbe3afaf252acb52d73c2'; 

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();

  if (!city) {
    alert('Please enter city name');
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      alert(data.message);
      return;
    }

    // Temperature
    document.getElementById('temperature').innerText = Math.round(data.main.temp) + '°C';

    // City Name
    document.getElementById('cityName').innerText = data.name;

    // Humidity
    document.getElementById('humidity').innerText = data.main.humidity + '%';

    // Wind Speed
    document.getElementById('wind').innerText = data.wind.speed + ' km/h';

    // Weather Icon Change
    const weatherMain = data.weather[0].main;
    const icon = document.getElementById('weatherIcon');

    if (weatherMain === 'Clear') icon.innerText = '☀️';
    else if (weatherMain === 'Clouds') icon.innerText = '☁️';
    else if (weatherMain === 'Rain') icon.innerText = '🌧️';
    else if (weatherMain === 'Snow') icon.innerText = '❄️';
    else if (weatherMain === 'Thunderstorm') icon.innerText = '⛈️';
    else icon.innerText = '⛅';
  } catch (error) {
    console.log(error);
    alert('Something went wrong!');
  }
}

// Enter key support
document.getElementById('cityInput').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    getWeather();
  }
});