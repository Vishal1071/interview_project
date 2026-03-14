import { NavLink, useNavigate } from 'react-router-dom';
import { FaInstagram } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { TbSquareDot } from "react-icons/tb";
import { MdOutlineLaptopChromebook } from "react-icons/md";
import { IoTabletPortraitOutline } from "react-icons/io5";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { FaBars } from "react-icons/fa";
import { useState } from 'react';



import './header.css'

const header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const setView = (view) => {
        document.body.className = view;
    };

  return (
    <>

    <div className='head'>
        <div className='compny'>
            <TbSquareDot />
            <h1>WIXSTUDIO</h1>
        </div>
        <div className='respondive'>
            <MdOutlineLaptopChromebook onClick={() => setView('desktop-view')} style={{cursor: 'pointer'}} />
            <IoTabletPortraitOutline onClick={() => setView('tablet-view')} style={{cursor: 'pointer'}} />
            <IoPhonePortraitOutline onClick={() => setView('phone-view')} style={{cursor: 'pointer'}} />
        </div>
        <div className='templet'>
            <h1>Edit Templet</h1>
        </div>
    </div>

      <div className={`nev ${menuOpen ? 'menu-open' : ''}`}>
        <FaBars className="burger" onClick={() => setMenuOpen(!menuOpen)} />
        <div className='manu'>
            <NavLink to="/about">ABOUT</NavLink>
            <NavLink to="/solution">SOLUTION</NavLink>
            <NavLink to="/insigts">INSIGHTS</NavLink>
            <NavLink to="/contact">CONTACT</NavLink>
        </div>
        <div className='tital'>
            <h1>PENH</h1>
        </div>
        <div className='icon'>
            <FaInstagram />
            <FaFacebookSquare />
            <FaXTwitter />
            <FaLinkedin />
            <FaYoutube />
        </div>
      </div>
    </>
  )
}

export default header
