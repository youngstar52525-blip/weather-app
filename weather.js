const API_KEY = '30cdb6bcc80f10fe6fc874bf33d8b2ed';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const getWeather = async (city) => {
    const response = await fetch(
        `${BASE_URL}?q=${city}&appid=${API_KEY}`
    );
    const data = await response.json();

    // added: stops the app from crashing when the city is not found
    if (!response.ok) {
        return 'City not found. Please try again.';
    }

    const {
        name,
        main: { temp },
        weather: [{ description }],
        wind: { speed }
    } = data;

    const celsius = (temp - 273.15).toFixed(1);

    return `Location: ${name}
    Temperature: ${celsius}°C
    Conditions: ${description}
    Wind Speed: ${speed} m/s`;
};

// everything below is my completion: the screenshots cut off here
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('search-btn');
    const input = document.getElementById('city-input');
    const results = document.getElementById('results');

    button.addEventListener('click', async () => {
        const city = input.value.trim();

        if (city === '') {
            results.innerText = 'Please enter a city name.';
            return;
        }

        results.innerText = 'Loading...';
        try{
            results.innerText = await getWeather(city);
        } catch (error){
            results.innerText = 'Error; ' + error.message
        }
    });
});