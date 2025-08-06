import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <>

    <header className='header d-flex'>
           <div className="logo d-flex"><p>Logo</p></div>
           <div className="search-bar"><div className="searchBar-wrapper"></div></div>
           <div className="nav-bar">
            <div className="nav-wrapper">
                <p>Home</p>
                <p>About</p>
                <p>Contact</p>
                <p>Help</p>
            </div>
           </div>
           
    </header>
    <div className="sub_nav">
        <div className="word-wrapper d-flex">
              <p>Featuread</p>
              <p>Wallpapers</p>
              <p>Nature</p>
              <p>3D Render</p>
              <p>Travel</p>
              <p>Flim</p>
              <p>Photography</p>
              <p>Sunset</p>
        </div>
    </div>
    
    </>
  )
}

export default Header