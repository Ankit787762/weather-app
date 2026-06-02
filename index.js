let input_name =document.querySelector(".input");
let btn =document.querySelector(".button");
let city =document.querySelector(".name");
let  temperature= document.querySelector(".temprature");
let dateTime =document.querySelector(".datetime");
let wind =document.querySelector(".wind");
let icon =document.querySelector(".icon");
btn.addEventListener("click",()=>{
    if(input_name.value!=""){
    getData();
    }
})
async function getData() {
    const geoUrl =`https://api.openweathermap.org/geo/1.0/direct?q=${input_name.value}&limit=1&appid=${apiKey}`;

    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    const lat = geoData[0].lat;
    const lon = geoData[0].lon;

    const weatherUrl =
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();
    city.textContent = weatherData.name;
    temperature.innerHTML =`Temperature: <strong>${weatherData.main.temp}°C</strong>`;
    wind.innerHTML =`Wind Speed: <strong>${weatherData.wind.speed} m/s</strong>`;
   dateTime.textContent =new Date(weatherData.dt * 1000).toLocaleString();
   icon.src =`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`;
}

const apiKey ="6a6c3eea497dd990c8a2076e70fd1025";

//openweather Api is used 