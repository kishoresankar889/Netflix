import React from 'react'
import { useNavigate } from 'react-router-dom'
import './banner.css'

const Banner = ({ movie = { id: 1 } }) => {
  const navigate = useNavigate()
  return (
    <header className='banner'>
      <video
        className='banner__backgroundVideo'
        src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-tv-0819.m4v"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className='banner__contents'>
        <h1 className='banner__title'>Netflix</h1>
        <p className='banner__description'>
          Discover trending movies and shows
        </p>
        <div className='banner__buttons'>
          <button className='banner__button banner__play' onClick={() => navigate(`/play/${movie.id}`)}
            > Play</button>
          <button className='banner__button banner__info'> Info</button>
        </div>
      </div>

      <div className='banner__fadeBottom' />
    </header>
  )
}

export default Banner
