const apiKey = "YOUR_API_KEY";

// Search by city
async function getWeather() {

    const city = document.getElementById("city").value;

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    displayWeather(data);
}

// Search using current location
function getLocation(){

    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(showPosition);
    }else{
        alert("Geolocation is not supported.");
    }

}

async function showPosition(position){

    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const url =
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    displayWeather(data);
}

// Display weather
function displayWeather(data){

    if(data.cod != 200){
        document.getElementById("weather").innerHTML =
        "<h3>City not found</h3>";
        return;
    }

    document.getElementById("weather").innerHTML = `
        <h2>${data.name}</h2>
        <h3>${data.main.temp} °C</h3>
        <p><strong>Weather:</strong> ${data.weather[0].main}</p>
        <p><strong>Description:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
    `;
}