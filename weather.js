let baseURLweather="https://api.weatherapi.com/v1/current.json?key=78da3925e9894c68bfb112630262506&q=";
let baselocation="https://nominatim.openstreetmap.org/reverse?format=jsonv2&";
let basesearchlocation="https://nominatim.openstreetmap.org/search?";
let basehourlydata="https://api.weatherapi.com/v1/forecast.json?key=78da3925e9894c68bfb112630262506&q=";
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
    let currentDate=new Date();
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
               select.appendChild(newOption);
        for(let i=1;i<=6;i++){
            var a=currentDate.getDay()+i;
            if((a>=7)){
                a-=7;
               let newOption=document.createElement("option");
               newOption.innerText=daynamearr[a];
               select.appendChild(newOption);
            }
            else{
             let newOption=document.createElement("option");
               newOption.innerText=daynamearr[a];
               select.appendChild(newOption);
            }
        
        }
       getreading(lat,lon);
       hourlyweeklydata(lat,lon,currentDate);
       
    });
        });
searchbtn.addEventListener("click",async()=>{
    if(searchlocation.value!=""){
        let address=searchlocation.value;
        let data =await getcordinates(address);
        let lat=data[0].lat;
        let lon=data[0].lon;
        let location=await getlocation(lat,lon);
        if(location.address.city) city.innerText=`${location.address.city}`;
        else if(location.address.state_district) city.innerText=`${location.address.state_district}`
        else city.innerText=`${location.address.state}`;
        country.innerText=`${location.address.country}`
        let currentDate=await getreading(lat,lon);
        hourlyweeklydata(lat,lon,currentDate);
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
const displayDate=(date)=>{
   // displaying the todays date information
    const monthnamearr=["Jan","Feb","Mar","Apr","May","June","July","Aug","Sep","Oct","Nov","Dec"]
    dateclass.innerText=`${daynamearr[date.getDay()]},${monthnamearr[date.getMonth()]} ${date.getDate()},${date.getFullYear()}`;

}
const getreading=async(lat,lon)=>{
    //data fetching
   let URLweather=`${baseURLweather}${lat},${lon}`
   let responseweather=await fetch(URLweather);
   let dataweather=await responseweather.json();
   let searchlocationdate=new Date(dataweather.location.localtime)
    await displayDate(searchlocationdate);
      // temperature reading
    let temp=(dataweather.current.temp_c);
    tempclass.innerText=`${temp}°C`;
    // // feelslike reading
    let feelstemp=(dataweather.current.feelslike_c);
    feelclass.innerText=`${feelstemp}°C`
    // //humditiy reading
    let humidity=(dataweather.current.humidity);
    humidityclass.innerText=`${humidity}%`
    // //wind reading
    let wind=dataweather.current.gust_kph;
    windclass.innerText=`${wind}km/h`;
    // //precipitation reading
    let precipitation=dataweather.current.precip_mm;
    precipitationclass.innerText=`${precipitation}mm`

    // //visibility reading
    let visibility=dataweather.current.vis_km
    visibilityclass.innerText=`${visibility}km`
     return searchlocationdate;
}
const getlocation=async(lat,lon)=>{
    let URLlocation=`${baselocation}lat=${lat}&lon=${lon}&zoom=10`;
    let responselocation= await fetch(URLlocation);
    let datalocation=await responselocation.json();
    return datalocation;
}

const hourlyweeklydata= async (lat,lon,date)=>{
        let hourlyapi=`${basehourlydata}${lat},${lon}&days=7`;
        let responsehr= await fetch(hourlyapi);
        let datahr= await responsehr.json();
        let index=0;
        currenthr=date.getHours()+1;
         gethourlytempreading(currenthr,datahr.forecast.forecastday[index].hour);  
        //weekyl update
        select.addEventListener("change",(event)=>{
                 currenthrforselectedday=0;
                 let currentday= event.target.value;
                 if(currentday=="Today") currenthrforselectedday=currenthr;
                const days=select.querySelectorAll("option");
                days.forEach((day)=>{
                if(day.value==currentday){
                    if(currenthr>=24){
                 gethourlytempreading(currenthrforselectedday,datahr.forecast.forecastday[day.index++].hour,day)
                } 
                   else{
                      gethourlytempreading(currenthrforselectedday,datahr.forecast.forecastday[day.index].hour,day)
                   }
                   }
            }) 
        })
       }
const gethourlytempreading=(currenthr,datahr,day)=>{
    let countdiv=0;
    hours.forEach(  (hr) => {
        if(currenthr>=24){
            currenthr-=24;
        }
        if(currenthr>12){
            hr.innerText=`${currenthr-12}PM`
        }
        else{
            if(currenthr==0) hr.innerText=`12AM`;
            else hr.innerText=`${currenthr}AM`
        }
        hourlytemp[countdiv].innerText=`${datahr[currenthr].temp_c}°C`;
        countdiv++;
        currenthr++
        })
}
