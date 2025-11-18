
import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState('')
  const [temp, setTemp] = useState(false)
  const [weather, setWeather] = useState([])
  
  
  useEffect(() => {
    const url = "https://api.weatherapi.com/v1/forecast.json"
    
    const api_key = "42feab104d4e4089af954939250805"
    fetch(`${url}?key=${api_key}&q=Ongole&days=3`)
    .then(response => response.json())
    .then(data => {
      setWeather(data)
      setTemp(true)
    })
    
  }, [])
  
  
  const searchWeather = () => {
    const url = "https://api.weatherapi.com/v1/forecast.json"
    const api_key = "42feab104d4e4089af954939250805"
    
    fetch(`${url}?key=${api_key}&q=${city}&days=3`)
    .then(response => {

      
      if (!response.ok) {
        setTemp(false);
        alert("Location not found")
          return;
      }
        return response.json()
      })
      
        .then(data => {
        if (data) {
          setWeather(data)
          setTemp(true)
          setCity('')
        }
    })
    
  }
 

  return (
    <>
       
      <div className='main'>
        <div className='mainChild' style={{width:'100%'}}>
     <img src="/weather7.JPG" style={{ borderRadius: '40px' }} />
     
        <div className="child1">
          <input
            id="inp"
            value={city}
            type="text"
            placeholder='Enter your city name only...'
            onChange={(event) =>  setCity(event.target.value) }
          />

          <button onClick={searchWeather} id="btn">Search</button>
        </div>
</div>

        {temp && weather && (
        <>
          <div className='child2'>
            <h1 id="place">{weather.location.name}</h1>
            <div className="child21">
              <img src={weather.current.condition.icon} />
              <h1 id="tempc">{weather.current.temp_c}°C</h1>
            </div>
            <div className="child21">
              <h1 id='region'>{weather.location.region} ,</h1>
              <h3 id='region'>{weather.location.country}</h3>
            </div>
          </div>

          <div className='child3'>

            <h1>Sunrise: {weather.forecast.forecastday[0].astro.sunrise}</h1>
            <h1>Sunset: {weather.forecast.forecastday[0].astro.sunset}</h1>
            <h1>max: {weather.forecast.forecastday[0].day.maxtemp_c}°C</h1>
            <h1>min: {weather.forecast.forecastday[0].day.mintemp_c}°C</h1>
          </div>
          <div className='child4'>
            {weather.forecast?.forecastday.map((day, index) => (
              <div style={{border:'4px solid white',borderRadius:'10px',padding:'25px'}}key={index}>
                <h1>{day.date}</h1>
                  <img src={day.day.condition.icon}/>
                  <h1>max:{day.day.maxtemp_c}°C </h1>
                <h1>min:  {day.day.mintemp_c}°C</h1>
              </div>
            ))}
          </div>         
        </>)}
      </div>
        
    </> 
  )
}
export default App