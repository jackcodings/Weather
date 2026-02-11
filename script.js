document.addEventListener("DOMContentLoaded", () => {

// API key from OpenWeatherMap
const apiKey = "112139379de6901833d5571c111afa46";


// References to HTML elements
// These allow JavaScript to interact with the page
const input = document.getElementById("cityInput");
const button = document.getElementById("searchBtn");
const weatherDiv = document.getElementById("weather");


// Listen for a click on the Search button or the Enter key in the input field
button.addEventListener("click", getWeather);

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});

// Main function that fetches weather data
async function getWeather() {

  // Get the city name from the input field
  // .trim() removes extra spaces before/after the text
  const city = input.value.trim();

  // If the input is empty, stop the function
  if (!city) return;

  // Show a message while fetching data
  weatherDiv.innerHTML = "Loading...";

  try {
    // Make a request to the OpenWeatherMap API
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );

    // If the response is not successful
    if (!res.ok) throw new Error("City not found");

    // Convert the response into a JavaScript object
    const data = await res.json();

    // Send the weather data to another function to display it
    displayWeather(data);

  } catch (error) {
    // If anything goes wrong, show an error message
    weatherDiv.innerHTML = `<p>${error.message}</p>`;
  }
}


// Function that updates the UI with weather data
function displayWeather(data) {

  // Destructure useful data from the API response
  const { name } = data;               // City name
  const { temp, feels_like, humidity } = data.main; // Temperature info
  const { speed } = data.wind;         // Wind speed
  const { description, icon } = data.weather[0]; // Weather details

  // Insert weather data into the page using template literals
  weatherDiv.innerHTML = `
    <h2>${name}</h2>

    <!-- Weather icon -->
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">

    <!-- Temperature -->
    <div class="temp">${Math.round(temp)}°C</div>

    <!-- Weather description -->
    <div class="description">${description}</div>

    <!-- Extra details -->
    <div class="details">
      <div>Feels like: ${Math.round(feels_like)}°</div>
      <div>Humidity: ${humidity}%</div>
      <div>Wind: ${speed} m/s</div>
    </div>
  `;
}

});