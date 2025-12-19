    document.addEventListener("DOMContentLoaded", () => {
    const cityInput = document.getElementById("city-input");
    const getWeatherBtn = document.getElementById("get-weather-btn");
    const weatherInfo = document.getElementById("weather-info");
    const cityNameDisplay = document.getElementById("city-name");
    const temperatureDisplay = document.getElementById("temperature");
    const descriptionDisplay = document.getElementById("description");
    const errorMessage = document.getElementById("error-message");

    const API_KEY = "448b9eec288639e27325fddf2fc7dbf6"; //env variables

    // ✅ Enter key support
    cityInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") getWeatherBtn.click();
    });

    getWeatherBtn.addEventListener("click", async () => {
        const city = cityInput.value.trim();
        if (!city) {
        showError("Please enter a city name.");
        return;
        }

        // ✅ Loading state
        getWeatherBtn.textContent = "Loading...";
        getWeatherBtn.disabled = true;
        clearDisplays();

        try {
        const weatherData = await fetchWeatherData(city);
        displayWeatherData(weatherData);
        } catch (error) {
        showError(error.message);
        } finally {
        // ✅ Reset button
        getWeatherBtn.textContent = "Get Weather";
        getWeatherBtn.disabled = false;
        }
    });

    async function fetchWeatherData(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
        )}&units=metric&appid=${API_KEY}`;
        const response = await fetch(url);

        console.log("Status:", response.status);

        if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP ${response.status}`);
        }

        return await response.json();
    }

    function displayWeatherData(data) {
        const { name, main, weather, sys } = data;
        cityNameDisplay.textContent = `${name}, ${sys.country}`;
        temperatureDisplay.textContent = `Temperature: ${main.temp}°C`;
        descriptionDisplay.textContent = `Weather: ${weather[0].description}`;

        weatherInfo.classList.remove("hidden");
        errorMessage.classList.add("hidden");
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove("hidden");
        weatherInfo.classList.add("hidden");
    }

    // ✅ Clear previous results
    function clearDisplays() {
        cityNameDisplay.textContent = "";
        temperatureDisplay.textContent = "";
        descriptionDisplay.textContent = "";
        errorMessage.classList.add("hidden");
        weatherInfo.classList.add("hidden");
    }
    });
