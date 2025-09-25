import React, { useEffect, useState } from 'react'
import './RowPost.css'
import axios from '../../Axios'
import { imageURL,APIKEY } from '../../Constants/Constants'
import YouTube from 'react-youtube'

function RowPost(props) {
    const [Movie,setMovie] = useState([])
    const [VideoID,setVideoID] = useState('')
    useEffect(()=>{
        axios.get(props.url).then((response)=>{
            console.log(response.data.results);
            setMovie(response.data.results)
        }).catch(err=>{
            alert("Network Error")
        });
    },[props.url])

    const opts = {
      height: '390',
      width: '100%',
      playerVars: {
        // https://developers.google.com/youtube/player_parameters
        autoplay: 1,
      }
    };
    const handleMovie = (id)=>{
        axios.get(`${props.show}/${id}/videos?api_key=${APIKEY}&language=en-US`).then((response)=>{
            console.log(response.data.results);
            if (response.data.results.length !== 0) {
                setVideoID(response.data.results[0].key);
            } else {
                console.log("No videos found");
            }
        })
    }
  return (
    <div className='row'>
      <h2>{props.title}</h2>
      <div className='posters'>
        {Movie.map((obj)=>{
            return(
                <img onClick={()=>handleMovie(obj.id)} key={obj.id} className='poster' src={`${imageURL}${obj?.poster_path}`} alt="" />
                
            )
        })}
      </div>
      {VideoID && <YouTube opts={opts} videoId={VideoID}/>}
    </div>
  )
}

export default RowPost
