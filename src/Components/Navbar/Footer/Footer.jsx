import React from 'react'
import "./Footer.css"
import youtube_icon from "../../../assets/assets/youtube_icon.png"
import twitter_icon from "../../../assets/assets/twitter_icon.png"
import instagram_icon from "../../../assets/assets/instagram_icon.png"
import facebook_icon from "../../../assets/assets/facebook_icon.png"

const Footer = () => {
  return (
    <div className="footer">
        
        <div className="footer-icons">
            <img src={youtube_icon} alt="YouTube" className='social-icons'/>
            <img src={twitter_icon} alt="Twitter" className='social-icons'/>
            <img src={instagram_icon} alt="Instagram" className='social-icons'/>
            <img src={facebook_icon} alt="Facebook" className='social-icons'/>
          </div>
          
          <P className="copyright-text"></P>
    </div>
  )
}

export default Footer