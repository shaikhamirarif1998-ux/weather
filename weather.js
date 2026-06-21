let baseURLweather="https://api.open-meteo.com/v1/forecast?";
let baselocation="https://nominatim.openstreetmap.org/reverse?format=jsonv2&";
let basesearchlocation="https://nominatim.openstreetmap.org/search?";
let basehourlydata="https://api.open-meteo.com/v1/forecast";
let searchlocation=document.querySelector(".search");
let searchbtn=document.querySelector(".searchbtn");
let tempclass=document.querySelector(".temperature")
let feelclass=document.querySelector(".feelslike .reading")
let humidityclass=document.querySelector(".humidity .reading");
let windclass=document.querySelector(".wind .reading");
let precipitationclass=document.querySelector(".precipitation .reading");
let visibilityclass=document.querySelector(".visibility .reading");
let city=document.querySelector(".city");
let country=document.querySelector(".country");
let dateclass=document.querySelector(".date");
let select=document.querySelector(".hourlydata select")
let hours=document.querySelectorAll(".pm");
let hourlytemp=document.querySelectorAll(".hourlytemp")
const daynamearr=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

window.addEventListener("DOMContentLoaded",()=>{
    // displaying the todays date information
    const date=new Date();
    const monthnamearr=["Jan","Feb","Mar","Apr","May","June","July","Aug","Sep","Oct","Nov","Dec"]
    dateclass.innerText=`${daynamearr[date.getDay()]},${monthnamearr[date.getMonth()]} ${date.getDate()},${date.getFullYear()}`;
    //current location fetching
    navigator.geolocation.getCurrentPosition(async (position)=>{
      let lat=position.coords.latitude;
      let lon=position.coords.longitude;
      let place= await getlocation(lat,lon);
      let cityname=place.address.city;
      city.innerText=`${cityname}`;
      country.innerText=`${place.address.country}`;
       //adding forecast days name
        let newOption=document.createElement("option");
               newOption.innerText="Today";
               select.append(newOption);
        for(let i=1;i<=7;i++){
            var a=date.getDay()+i;
            if((a>=7)){
                a-=7;
               let newOption=document.createElement("option");
               newOption.innerText=daynamearr[a];
               select.append(newOption);
            }
            else{
             let newOption=document.createElement("option");
               newOption.innerText=daynamearr[a];
               select.append(newOption);
            }
        }
       getreading(lat,lon);
       hourlydata(lat,lon,date);
       
    });
        });
searchbtn.addEventListener("click",async()=>{
    if(searchlocation.value!=""){
        let address=searchlocation.value;
        let data =await getcordinates(address);
        let lat=data[0].lat;
        let lon=data[0].lon;
        let location=await getlocation(lat,lon);
        console.log(address);
        console.log(location.address.country)
        if(location.address.country==address[0].toUpperCase()+address.slice(1).toLowerCase()) country.innerText="";
        else country.innerText=`${location.address.country}`
         city.innerText=`${address[0].toUpperCase()}${address.slice(1).toLowerCase()}`;;
        getreading(lat,lon);
    }
    else{
        alert("pls enter location")
    }
})
const getcordinates=async(address)=>{
    let URLSearchLocation=`${basesearchlocation}q=${address}&format=json`;
    let responsel=await fetch(URLSearchLocation);
    let datal= await responsel.json();
    return datal;
}
const getreading=async(lat,lon)=>{
    //data fetching
   let URLweather=`${baseURLweather}latitude=${lat}&longitude=${lon}&models=gfs_seamless&current=temperature_2m,precipitation,relative_humidity_2m,apparent_temperature,wind_speed_10m,visibility`;
   let responseweather=await fetch(URLweather);
   let dataweather=await responseweather.json();
      // temperature reading
    let temp=(dataweather.current.temperature_2m);
    tempclass.innerText=`${temp}°C`;
    // feelslike reading
    let feelstemp=(dataweather.current.apparent_temperature);
    feelclass.innerText=`${feelstemp}°C`
    //humditiy reading
    let humidity=(dataweather.current.relative_humidity_2m);
    humidityclass.innerText=`${humidity}%`
    //wind reading
    let wind=dataweather.current.wind_speed_10m;
    windclass.innerText=`${wind}km/h`;
    //precipitation reading
    let precipitation=(dataweather.current.precipitation);
    precipitationclass.innerText=`${precipitation}mm`

    //visibility reading
    let visibility=(dataweather.current.visibility);
    visibilityclass.innerText=`${visibility}m`
}
const getlocation=async(lat,lon)=>{
    let URLlocation=`${baselocation}lat=${lat}&lon=${lon}`;
    let responselocation= await fetch(URLlocation);
    let datalocation=await responselocation.json();
    return datalocation;
}
const hourlydata= async (lat,lon,date)=>{
        let hourlyapi=`${basehourlydata}?latitude=${lat}&longitude=${lon}&hourly=temperature_2m&timezone=auto`;
        let responsehr= await fetch(hourlyapi);
        let datahr= await responsehr.json();
          //hour update;
        let currenthr=date.getHours();
        let countdiv=0;
        hours.forEach(  (hr) => {
            currenthr++; 
            gethourlytempreading(currenthr,datahr,countdiv);  
            countdiv++;
            if(currenthr>=12){
                hr.innerText=`${currenthr-12}PM`

            }
            else{
                hr.innerText=`${currenthr}AM`
            }
        })
  
    }
 const gethourlytempreading=(currenthr,datahr,countdiv)=>{
     hourlytemp[countdiv].innerText=`${datahr.hourly.temperature_2m[currenthr]}°C`;
 }
