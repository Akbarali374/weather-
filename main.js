window.onload = function () {
  alert("Welcome to Akbarali's project");
};





const key = "2c6f86c6a4201eaa43b709b19b46bb09";

const form = document.querySelector("form");
const input = document.querySelector("input");
const weather = document.querySelector(".weather");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log(input.value);

  getData(
    `https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${key}&units=metric`
  );
});

const getData = async (link) => {
  const req = await fetch(link);
  const data = await req.json();
  writeData(data);
};

// 🌤️ Barcha ob-havo holatlari uchun rasm funksiyasi
const weathering = (info) => {
  if (info == "Clear") {
    return "./images/clear.png";
  } else if (info == "Clouds") {
    return "./images/clouds.png";
  } else if (info == "Drizzle") {
    return "./images/drizzle.png";
  } else if (info == "Rain") {
    return "./images/rain.png";
  } else if (info == "Mist") {
    return "./images/mist.png";
  } else if (info == "Snow") {
    return "./images/snow.png";
  } else {
    return "./images/mist.png"; // default rasm
  }
};

// 🌡️ Ma'lumotlarni ekranga yozuvchi funksiya
const writeData = (data) => {
  if (data?.cod == 404) {
    weather.innerHTML = `<h4>${data?.message}</h4>`;
  } else {
    weather.innerHTML = `
      <img src=${weathering(
        data?.weather[0]?.main
      )} class="weather-icon" alt="" />
      <h1 class="temp">${Math.floor(data?.main?.temp)}°C</h1>
      <h2 class="city">${data?.name}</h2>
      <div class="details">
        <div class="col">
          <img src="./images/humidity.png" alt="" />
          <div>
            <p class="humidity">${data?.main?.humidity}%</p>
            <p>humidity</p>
          </div>
        </div>
        <div class="col">
          <img src="./images/wind.png" alt="" />
          <div>
            <p class="wind">${data?.wind?.speed} km/h</p>
            <p>wind speed</p>
          </div>
        </div>
      </div>
    `;
  }
};
