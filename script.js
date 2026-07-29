const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");


form.addEventListener("submit", function(e){

    e.preventDefault();

    const city = cityInput.value.trim();

    if(city !== ""){
        getWeather(city);
    }

});


async function getWeather(city){

    const apiKey = "c1e50bb2586d53e82ac8238285cc7c93";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;


    const response = await fetch(url);
    const data = await response.json();


    document.getElementById("temperature").innerHTML =
        `${data.main.temp}°C`;

    document.getElementById("condition").innerHTML =
        data.weather[0].description;

    document.getElementById("location").innerHTML =
        data.name;

    document.getElementById("humidity").innerHTML =
        `${data.main.humidity}%`;

    document.getElementById("wind").innerHTML =
        `${data.wind.speed} km/h`;

}