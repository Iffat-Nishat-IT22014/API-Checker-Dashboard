const EMAIL_API_KEY = "CQlZyL0b6ka6FszsHWj6we7WWkUMdTys";
const WEATHER_API_KEY = "ed2dcdeecf5965db84dc8d439016b770";

// Email Checker
function checkEmail() {
    let email = document.getElementById("email").value;

    fetch(`https://api.apilayer.com/email_verification/check?email=${email}`, {
        headers: {
            "apikey": EMAIL_API_KEY
        }
    })
    .then(res => res.json())
    .then(data => {
        if (data.smtp_check) {
            document.getElementById("emailResult").innerHTML =
                "✅ Email is deliverable";
        } else {
            document.getElementById("emailResult").innerHTML =
                "❌ Email is not deliverable";
        }
    })
    .catch(() => {
        document.getElementById("emailResult").innerHTML =
            "Error checking email";
    });
}


function checkWeather() {
    let city = document.getElementById("city").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`)
    .then(res => res.json())
    .then(data => {
        const weather = data.weather[0].main.toLowerCase();
        const weatherResult = document.getElementById("weatherResult");

        // Set text and emoji
        weatherResult.innerHTML = `${getWeatherEmoji(weather)} ${data.name}: ${data.main.temp}°C, ${data.weather[0].description}`;

        // Set color based on weather
        weatherResult.style.color = getWeatherColor(weather);
    })
    .catch(() => {
        const weatherResult = document.getElementById("weatherResult");
        weatherResult.innerHTML = "City Not Found";
        weatherResult.style.color = "#ff0000"; // red for error
    });
}

// Function to return emoji based on weather
function getWeatherEmoji(weather) {
    switch(weather) {
        case "clear": return "☀️";
        case "clouds": return "☁️";
        case "rain": return "🌧";
        case "thunderstorm": return "⛈";
        case "snow": return "❄️";
        case "mist":
        case "fog": return "🌫";
        default: return "🌤";
    }
}

// Function to return color based on weather
function getWeatherColor(weather) {
    switch(weather) {
        case "clear": return "#FFD700";       // sunny = gold
        case "clouds": return "#B0C4DE";      // clouds = light steel blue
        case "rain": return "#1E90FF";        // rain = dodger blue
        case "thunderstorm": return "#8B0000"; // thunder = dark red
        case "snow": return "#00CED1";        // snow = dark turquoise
        case "mist":
        case "fog": return "#A9A9A9";         // mist/fog = dark gray
        default: return "#FFA500";            // default = orange
    }
}

