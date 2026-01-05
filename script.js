const searchvalue=document.querySelector("#searchbox")
const searchbutton=document.querySelector(".image")
const weatherimage=document.querySelector("#weather")
const apikey= "6c7d6f9bda3586d79bad726f0e08a573"
const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric"

window.onload=function(){
    func("&q=delhi")
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition((position)=>{
            const lat=position.coords.latitude
            const lon=position.coords.longitude
            const value=`&lat=${lat}&lon=${lon}`
            func(value)
        },(error)=>{
          alert("Location access denied")
        })
    }
}
searchbutton.addEventListener("click",function(e){
    let value=searchvalue.value.trim().toLowerCase();
    if(value===""){
        alert("please enter a city name")
        return;
    }
    const capital={
      india:"Delhi",
      usa:"Washington,US",
      russia:"Moscow",
      japan:"Tokyo",
      pakistan:"Islamabad",
      france:"paris"
    }
   if(capital[value]){
    value=capital[value];
   }
   func("&q="+value)
});
searchvalue.addEventListener("keypress",function(e){
   if(e.key=="Enter"){
    searchbutton.click()
   }
})
async function func(value){
 const response=await fetch(apiurl + value + `&appid=${apikey}`)
const data= await response.json()
if(data.cod==="404"){
    alert("city not found")
    searchvalue.value=""
    return;
}
if(data.main.temp<0){
    weatherimage.src="snow1.png"
}
else if(data.weather[0].main=="Clouds"){
    weatherimage.src="cloud2.png"
}
else if(data.weather[0].main=="Rain"){
    weatherimage.src="rain2.png"
}
else if(data.weather[0].main=="Drizzle"){
    weatherimage.src="drizzle.png"
}
else if(data.weather[0].main=="Clear"){
    weatherimage.src="claer1.png"
}
else if(data.weather[0].main=="Mist"){
    weatherimage.src="mist2.png"
}
else if(data.weather[0].main=="Snow"){
    weatherimage.src="snow1.png"
}
const weatherdata=document.querySelector(".weatherdata")
weatherdata.innerHTML=Math.round(data.main.temp) + "°C"
const city=document.querySelector(".city")
city.innerHTML=data.name
const percent=document.querySelector(".percent")
percent.innerHTML=data.main.humidity + "%"
const speed=document.querySelector(".speed")
speed.innerHTML=data.wind.speed + " km/h "
}
