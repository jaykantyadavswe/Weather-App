import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"

export default function SearchBox() {
    let [city, setCity] = useState("");

    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(city);
        setCity("");
    }

    return (
        <div className='SearchBox' onSubmit={handleSubmit}>
            <h3>Search for the weather</h3>
            <form action="">
                <TextField id="city" label="City-Name" variant="outlined" value={city} onChange={handleChange} required />
                <br />
                <br />
                <Button variant="contained" type='submit'>
                    SEARCH
                </Button>
            </form>
        </div>
    )
}
