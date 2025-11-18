import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './play.css'

const Play = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  // Sample movie data
  const movieDatabase = {
    1: { title: 'The Crown', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    2: { title: 'Stranger Things', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    3: { title: 'The Witcher', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    4: { title: 'Bridgerton', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    5: { title: 'The Diplomat', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    6: { title: 'Ginny & Georgia', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    7: { title: 'John Wick', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    8: { title: 'Top Gun Maverick', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    9: { title: 'Mission Impossible', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    10: { title: 'Fast & Furious', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    11: { title: 'Deadpool', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    12: { title: 'Aquaman', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    13: { title: 'Always Be My Baby', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    14: { title: 'Knives Out', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    15: { title: 'The Platform', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    16: { title: 'Tropic Thunder', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    17: { title: 'Superbad', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    18: { title: 'The Grand Budapest', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    19: { title: 'Our Planet', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    20: { title: 'The Last Chance', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    21: { title: 'Tiger King', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    22: { title: 'Fyre', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    23: { title: "Don't Look Up", video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    24: { title: 'The Social Dilemma', video: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  }

  const movie = movieDatabase[id] || { title: 'Video Not Found', video: null }

  return (
    <div className='play'>
      <button className='play__back' onClick={() => navigate(-1)}>
        ← Back
      </button>
      
      <div className='play__container'>
        <h1 className='play__title'>{movie.title}</h1>
        
        {movie.video ? (
          <video 
            className='play__video' 
            controls 
            autoPlay
            src={movie.video}
          />
        ) : (
          <div className='play__notFound'>
            <p>Video not found</p>
          </div>
        )}

        <div className='play__info'>
          <h2>Now Playing: {movie.title}</h2>
          <p>Enjoy your movie! Use the controls to play, pause, and adjust the volume.</p>
        </div>
      </div>
    </div>
  )
}

export default Play
