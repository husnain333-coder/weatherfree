  

      let data =  '' ;
   
       async function hus() {
          const API_KEY = "c339465b4c5dd4fddc76809da8cf3caf";
          let city = document.getElementById('name').value || "Toba Tek Singh"


      const ali = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)

      data =  await ali.json()
      console.log(data)

      document.getElementById('cityName').textContent = data.name
      document.getElementById('cityName2').textContent = data.name
      document.getElementById('country').textContent = data.sys.country
      document.getElementById('fell').textContent = data.main.feels_like
      document.getElementById('hum').textContent = data.main.humidity + "%"
      document.getElementById('tem').textContent = data.main.temp + "°C"
      document.getElementById('gra').textContent = data.main.grnd_level + "hpa"
      document.getElementById('pre').textContent = data.main.pressure + "hpa"

      let img1 = document.getElementById('img1')
  let weather = data.weather[0].main
      document.getElementById('cle').textContent = weather
      
      if(weather.includes('Clear')){
        img1.src = "./assects/img/sun.png"
      }else if(weather.includes('Clouds')){
        img1.src = "./assects/img/rain.png"
      }else{
        img1.src = "./assects/img/cloud.png"

      }

       }
       hus()