const apiKey = "f0b362d965af3e3897d35e9d7beb3773&";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";



const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button")

const weatherIcon = document.querySelector(".wicon");




async function checkWeather(city){
    const response = await fetch(apiUrl + city + `&appid=${apiKey}` );  //fetching api

    if(response.status == 404){                                             //if invalid city name entered 
        document.querySelector(".errormsg").style.display = "block";    
        document.querySelector(".weather").style.display = "none"
    }else{                                                                 //if ok


         var data =  await response.json();                             //convert api data and alocate to data 

    // console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + " %";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";


    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "img/clouds.png";
    }else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "img/clear.png";
    }else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "img/rain.png";
    }else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "img/drizzle.png";
    }else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "img/mist.png";
    }else if(data.weather[0].main == "Snow"){
        weatherIcon.src = "img/snow.png";
    }
    
    document.querySelector(".weather").style.display = "block";

      document.querySelector(".errormsg").style.display = "none";


    }
}




searchBtn.addEventListener("click", () => {
    
    checkWeather(searchBox.value);
})


