document.querySelector("#search").addEventListener("submit", async (event) => {
  event.preventDefault();

  const cityName = document.querySelector("#city_name").value.trim();

  if (!cityName) {
    alert("Por favor, digite o nome de uma cidade.");
    return;
  }

  const apiKey = "c928501ded734f9bec8a3bce79f8e776";
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apiKey}&units=metric&lang=pt_br`;

  const results = await fetch(apiUrl);
  const json = await results.json();

  if (json.cod === 200) {
    showInfo({
      city: json.name,
      country: json.sys.country,
      temp_description: json.main.temp,
      temp_max_value: json.main.temp_max,
      temp_min_value: json.main.temp_min,
      description: json.weather[0].description,
      temp_image: json.weather[0].icon,
      wind_value: json.wind.speed,
      humidity_value: json.main.humidity,
    });

  } else {
    showAlert("Cidade não encontrada. Por favor, verifique o nome e tente novamente.");
  }
});

function showInfo(json) {
    showAlert('');

    document.querySelector("#weather_data").classList.add("show");

    document.querySelector('#title').innerHTML = `${json.city}, ${json.country}`;

    document.querySelector('#temp_description').innerHTML = `${json.temp_description.toFixed(1).toString().replace('.', ',')} <sup>°C</sup>`;

    document.querySelector('#temp_details').innerHTML = `${json.description}`;

    document.querySelector('#temp_image').setAttribute('src', `https://openweathermap.org/img/wn/${json.temp_image}@2x.png`);

    document.querySelector('#temp_max_value').innerHTML = `${json.temp_max_value.toFixed(1).toString().replace('.', ',')} <sup>°C</sup>`;
    document.querySelector('#temp_min_value').innerHTML = `${json.temp_min_value.toFixed(1).toString().replace('.', ',')} <sup>°C</sup>`;

    document.querySelector("#humidity_value").innerHTML = `${json.humidity_value}%`;

    document.querySelector("#wind_value").innerHTML = `${json.wind_value.toFixed(1).toString().replace('.', ',')} m/s`;
}

function showAlert(msg) {
    document.querySelector("#alert").innerHTML = msg;
}