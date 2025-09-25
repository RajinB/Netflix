import React, { useEffect, useState } from 'react'
import { APIKEY, imageURL } from '../../Constants/Constants'
import './Banner.css'
import axios from '../../Axios'

function Banner() {
    const [Movie, setMovie] = useState()
    useEffect(() => {
        axios.get(`trending/all/week?api_key=${APIKEY}&language=en-US`).then((response) => {
            // console.log(response.data.results);
            const results = response.data.results;
            const randomIndex = Math.floor(Math.random() * results.length);
            setMovie(results[randomIndex])
        })
    }, [])
    return (
        <div
            style={{
                backgroundImage: `url(${imageURL}${Movie?.backdrop_path})`,
            }}
            className='banner'>
            <div className='content'>
                <h1 className="title">{Movie?.title || Movie?.name}</h1>
                <div className='banner_buttons'>
                    <button className='button'>Play</button>
                    <button className='button'>My List</button>
                </div>
                <h2 className='discription'>{Movie && Movie.overview}</h2>
            </div>
            <div className="fade_bottam"></div>
        </div>
    )
}

export default Banner
