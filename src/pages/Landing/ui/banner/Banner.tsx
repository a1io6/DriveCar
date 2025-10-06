import React from 'react'
import './banner.scss'
import photo from '../../assets/main.photo/la_telegram.svg'
import photo1 from '../../assets/main.photo/ri_facebook-fill.svg' 
import photo2 from '../../assets/main.photo/ri_instagram-line.svg' 
import photo3 from '../../assets/main.photo/ri_twitter-line.svg' 

export default function Banner() {
  return (
    <div className='banner'>
      <div className='section1'>
        <div className='pres'>
          <h1>Выбери свой автомобиль</h1>
          <h3>Bishkek, Kyrgyzstan</h3>
        </div>
        <div className='networks'>
          <p>Наши социальные сети</p>
          <nav>
            <img src={photo} alt="network-1" />
            <img src={photo1} alt="network-2" />
            <img src={photo2} alt="network-3" />
            <img src={photo3} alt="network-4" />
          </nav>
        </div>
      </div>
    </div>
  )
}

