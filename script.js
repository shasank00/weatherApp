const API_KEY = "d1845658f92b31c64bd94f06f7188c9c";


const grantBtn = document.querySelector("[data-grantAccess]");

const grantBox = document.querySelector(".grant-location-container");
const loadingBox = document.querySelector(".loading-container");
const infoBox = document.querySelector(".user-info-container");


function show(el) {
  grantBox.classList.remove("active");
  loadingBox.classList.remove("active");
  infoBox.classList.remove("active");


  
  el.classList.add("active");
}

function render(data) {
  document.querySelector("[data-cityName]").innerText = data.name;

  document.querySelector("[data-countryIcon]").src =
    `https://flagcdn.com/144x108/${data.sys.country.toLowerCase()}.png`;

  document.querySelector("[data-weatherDesc]").innerText =
    data.weather[0].description;

  document.querySelector("[data-weatherIcon]").src =
    `https://openweathermap.org/img/w/${data.weather[0].icon}.png`;

  document.querySelector("[data-temp]").innerText =
    data.main.temp + " °C";

  document.querySelector("[data-windspeed]").innerText =
    data.wind.speed + " m/s";

  document.querySelector("[data-humidity]").innerText =
    data.main.humidity + "%";

  document.querySelector("[data-cloudiness]").innerText =
    data.clouds.all + "%";
}


async function getWeather(lat, lon) {
  show(loadingBox);

  try {
    const res = await fetch(

      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );

    const data = await res.json();

    show(infoBox);
    render(data);

  } catch {

    console.log("Error fetching weather");
  }
}


function getLocation() {

  if  (!navigator.geolocation) {
    
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition((pos) => {

    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    getWeather(lat, lon);

  });
}

grantBtn.onclick = getLocation;


show(grantBox);
