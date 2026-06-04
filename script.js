let language = "en";

function toggleLanguage(){

    if(language === "en"){

        language = "ka";

        title.innerText = "☁️ ამინდის აპლიკაცია";

        city.placeholder = "შეიყვანე ქალაქი";

        searchBtn.innerText = "ძებნა";

        locationBtn.innerText = "📍 ჩემი მდებარეობა";

        humidityText.innerText = "ტენიანობა";

        windText.innerText = "ქარი";

        feelsText.innerText = "იგრძნობა";

        langBtn.innerText = "🇬🇧 English";

    }else{

        language = "en";

        title.innerText = "☁️ Weather App";

        city.placeholder = "Enter city...";

        searchBtn.innerText = "Search";

        locationBtn.innerText = "📍 My Location";

        humidityText.innerText = "Humidity";

        windText.innerText = "Wind";

        feelsText.innerText = "Feels Like";

        langBtn.innerText = "🇬🇪 ქართული";
    }
}

function getEmoji(code){

    if(code === 0) return "☀️";

    if([1,2].includes(code)) return "🌤️";

    if(code === 3) return "☁️";

    if([45,48].includes(code)) return "🌫️";

    if([51,53,55,61,63,65,80,81,82].includes(code))
        return "🌧️";

    if([71,73,75,85,86].includes(code))
        return "❄️";

    if([95,96,99].includes(code))
        return "⛈️";

    return "🌤️";
}

function updateBackground(code){

    document.body.className="";

    if(code===0)
        document.body.classList.add("sunny");

    else if([1,2,3].includes(code))
        document.body.classList.add("cloudy");

    else if([51,53,55,61,63,65,80,81,82].includes(code))
        document.body.classList.add("rainy");

    else if([71,73,75,85,86].includes(code))
        document.body.classList.add("snowy");

    else if([95,96,99].includes(code))
        document.body.classList.add("storm");

    else
        document.body.classList.add("default");
}

async function loadWeather(lat,lon,name){

    const response =
    await fetch(
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`
    );

    const data = await response.json();

    const current = data.current;

    cityName.innerText = name;

    temp.innerText =
    current.temperature_2m + "°C";

    humidity.innerText =
    current.relative_humidity_2m;

    wind.innerText =
    current.wind_speed_10m;

    feels.innerText =
    current.apparent_temperature;

    weatherIcon.innerText =
    getEmoji(current.weather_code);

    description.innerText =
    "Weather Code: " +
    current.weather_code;

    updateBackground(
        current.weather_code
    );
}

async function getWeather(){

    const cityNameInput =
    document.getElementById("city").value;

    if(!cityNameInput) return;

    const geo =
    await fetch(
`https://geocoding-api.open-meteo.com/v1/search?name=${cityNameInput}&count=1`
    );

    const geoData =
    await geo.json();

    if(!geoData.results){
        alert("City not found");
        return;
    }

    const place =
    geoData.results[0];

    loadWeather(
        place.latitude,
        place.longitude,
        place.name + ", " +
        place.country
    );
}

function getLocationWeather(){

    navigator.geolocation.getCurrentPosition(

        (position)=>{

            loadWeather(
                position.coords.latitude,
                position.coords.longitude,
                "📍 My Location"
            );

        },

        ()=>{

            alert(
                "Location permission denied"
            );

        }

    );

}

document
.getElementById("city")
.addEventListener(
"keypress",
function(e){

    if(e.key==="Enter")
        getWeather();

});