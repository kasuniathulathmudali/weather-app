const apiKey = "8a5dbb3792e82a153647c2acf737de6d";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {

    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    const data = await response.json();

    console.log(data); 

    
    if (data.cod === "404") {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        return;
    }

   
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    
    const condition = data.weather[0].main.toLowerCase();

    if (condition.includes("cloud")) {
        weatherIcon.src = "img/clouds.png";

    } else if (condition.includes("clear")) {
        weatherIcon.src = "img/clear.png";

    } else if (condition.includes("rain")) {
        weatherIcon.src = "img/rain.png";

    } else if (condition.includes("drizzle")) {
        weatherIcon.src = "img/drizzle.png";

    } else if (
        condition.includes("mist") ||
        condition.includes("fog") ||
        condition.includes("haze")
    ) {
        weatherIcon.src = "img/mist.png";

    } else {
        weatherIcon.src = "img/clear.png";
    }

    
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
}


searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});


searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});