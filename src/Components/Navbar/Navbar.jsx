import React from 'react'
import "./Navbar.css"
import Logo from "../../assets/assets/logo.png"
import search_icon from "../../assets/assets/search_icon.svg"
import bell_icon from "../../assets/assets/bell_icon.svg"
import Profile_img from "../../assets/assets/profile_img.png"
import caret_icon from "../../assets/assets/caret_icon.svg"



const Navbar = () => {
  return (
    <div className="navbar">
        <div className='navbar-left'>
            <img src={Logo} alt='Netflix Logo' className='navbar-logo'/>
            <ul>
                <li>Home</li>
                <li>TV Shows</li>
                <li>Movies</li>
                <li>My List</li>
                <li>New & Popular</li>
                <li>Browse by Languages</li>
            </ul>
            
        </div>
        <div className='navbar-right'>
            <img src={search_icon} alt='Search Icon' className='icons'/>
            <p>children</p>
            <img src={bell_icon} alt='Bell Icon' className='icons'/>
            <div className='navbar-profile'>
                <img src={Profile_img} alt='Profile' className='profile'/>
                <img src={caret_icon} alt='Caret Icon' className=''/>
                <div className="dropdown">
                    <p>Sign Out</p>
                </div>
            </div>
        </div>
    </div>

  )
}

export default Navbar