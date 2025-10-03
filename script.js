const apiKey = '2bfcaa7b6227b0a7d50a0f2ad2e02186';

async function getWeather() {
    const city = document.getElementById('cityInput').value;
    if (!city) return alert('Please enter a city name');
    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('City not found');
        const data = await response.json();

        document.getElementById('cityName').textContent = data.name;
        document.getElementById('temperature').textContent = `${data.main.temp} °C`;
        document.getElementById('description').textContent = data.weather[0].description;
        document.getElementById('humidity').textContent = `Humidity: ${data.main.humidity}%`;
        document.getElementById('windSpeed').textContent = `Wind Speed: ${data.wind.speed} m/s`;
        document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        document.getElementById('weatherResult').style.display = 'block';
    } catch (error) {
        alert(error.message);
    }
}
