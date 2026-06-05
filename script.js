function getWeather(){

    let city = document.getElementById("city").value;

    if(city === ""){
        document.getElementById("result").innerHTML =
        "Please enter a city name";
        return;
    }

    document.getElementById("result").innerHTML =
    `
    <h3>${city}</h3>
    <p>🌡 Temperature: 30°C</p>
    <p>☁ Condition: Cloudy</p>
    <p>💧 Humidity: 65%</p>
    `;
}