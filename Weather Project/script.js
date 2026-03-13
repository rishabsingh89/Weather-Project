const cities=[
{name:"Delhi",lat:28.61,lon:77.20},
{name:"London",lat:51.50,lon:-0.12},
{name:"Tokyo",lat:35.68,lon:139.69}
];

function weatherInfo(code){

if(code==0) return {text:"Clear Sky",emoji:"☀️"};
if(code<=3) return {text:"Partly Cloudy",emoji:"⛅"};
if(code<=48) return {text:"Cloudy",emoji:"☁️"};
if(code<=67) return {text:"Rain",emoji:"🌧"};
if(code<=77) return {text:"Snow",emoji:"❄️"};
if(code<=99) return {text:"Storm",emoji:"⛈"};

return {text:"Unknown",emoji:"🌍"};

}

function fetchWeather(city){

let url=`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`;

return fetch(url)
.then(response=>response.json())
.then(data=>{

let temp=data.current_weather.temperature;
let code=data.current_weather.weathercode;

let info=weatherInfo(code);

return{
city:city.name,
temperature:temp,
condition:info.text,
emoji:info.emoji
};

});

}

function loadWeather(){

document.getElementById("weatherContainer").innerHTML="";
document.getElementById("loading").innerHTML='<div class="spinner"></div>';

let requests=cities.map(city=>fetchWeather(city));

Promise.all(requests)

.then(results=>{

document.getElementById("loading").innerHTML="";

results.forEach(weather=>{

let card=`
<div class="card">
<div class="city">${weather.city}</div>
<div class="emoji">${weather.emoji}</div>
<div class="temp">${weather.temperature}°C</div>
<div class="condition">${weather.condition}</div>
</div>
`;

document.getElementById("weatherContainer").innerHTML+=card;

});

})

.catch(error=>{

document.getElementById("loading").innerHTML="";
document.getElementById("weatherContainer").innerHTML=
'<p class="error">⚠ Error loading weather data</p>';

});

}