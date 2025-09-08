import React from 'react'
import "./Home.css"
import Navbar from '../../Components/Navbar/Navbar'
import hero_banner from "../../assets/assets/hero_banner.jpg"
import hero_title from "../../assets/assets/hero_title.png"
import play_Icon from "../../assets/assets/play_icon.png"
import info_Icon from "../../assets/assets/info_icon.png"
import TitleCards from '../../Components/Navbar/Title Cards/TitleCards'


const Home = () => {
  return (
    <div className="home">
      <Navbar/>
      <div className='hero'>
        <img src={hero_banner} alt="" className='banner-img'/>
        <div className="hero-caption">
         <img src={hero_title} alt="" className='caption-img'/>
         <p>An action film starring Tony Jaa, it follows Kham, a young Thai martial artist who travels to Australia to rescue his stolen elephants. Along the way, he faces a powerful crime syndicate and showcases breathtaking Muay Thai combat, including bone-crunching fight sequences and an iconic continuous one-take action scene.</p>
        <div className="hero-btns">
            <button className='btn'><img src={play_Icon} alt="" />Play</button>
            <button className= "btn dark-btn"><img src={info_Icon} alt="" /> More Info</button>
        
        </div>
        <TitleCards/>
        </div>
      </div>
      <div className='more-cards'>
        <TitleCards title= {"Blockbuster Action Movies"}/>
        <TitleCards title= {"Only on Netflix"}/>
        <TitleCards title= {"Upcoming Movies"}/>
        <TitleCards title= {"Top Picks for You"}/>
      </div>
      
    </div>
  )
}

export default Home