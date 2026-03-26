import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
import "./SearchBox.css"
import PinDropIcon from '@mui/icons-material/PinDrop';

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    const API_URl = "http://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "2b093630c1ff9fe41e495320c255606f";

    let getWeatherInfo = async () => {
        try {
            let response = await fetch(`${API_URl}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            console.log(jsonResponse);
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description
            };

            console.log(result);
            return result;
        } catch (err) {
            throw err;
        }
    };


    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
        try {
            event.preventDefault();
            console.log(city);
            setCity("");
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
        } catch (err) {
            setError(true);
        }

    }

    return (
        <div className='SearchBox' onSubmit={handleSubmit}>
            <form action="" className='inp-form'>
                <input type="text" name="" id="city" placeholder='Search city...' value={city} onChange={handleChange} required  className='InputBox'/>
                <button className='SearchBtn'>
                    <PinDropIcon />
                </button>
                {error && <p style={{ color: "red" }}>No Such Place exists</p>}
            </form>
        </div>
    )
}

{/* <TextField id="city" label="City-Name" variant="outlined" value={city} onChange={handleChange} required />
<Button type='submit'>
    <PinDropIcon className='pinDrop'/>
</Button> */}