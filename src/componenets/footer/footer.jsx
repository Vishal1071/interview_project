import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import './footer.css'

const footer = () => {
  return (
    <>
    <div className='footer'>
            <h1>PEHN</h1>
        <div className='secation-first'>
            <a href="#">ABOUT</a>
            <a href="#">SOLUTIONS</a>
            <a href="#">INSIGHTS</a>
            <a href="#">CONTACT</a>

            <div className='icones'>
                <FaInstagram />
                <FaFacebookSquare />
                <FaXTwitter />
                <FaLinkedin />
                <FaYoutube />
            </div>

            <div className='footer-text'>
                <p>Terry Francine Street, San Francisco, CA 94158 </p>
                <p>info@mysite.com  |  123-456-7890</p>
            </div>
        </div>

        <div className='secation-second'>
            <h1>Stay Updated with the Latest</h1>

            <form action="">
                <label htmlFor="">Email*</label>
                <input type="email" placeholder='Enter an email address like example@mysite.com' />
                <div className='lable'>
                <input type="checkbox" id="newsletter" />
                <label htmlFor="newsletter">Yes, subscribe  me to youer newsletter.</label>
                </div>
                <button>Submit</button>
            </form>
        </div>

        <div className='footer-end'>
            <p>Privecy Policy</p>
            <p>Accessiblity Statememnt</p>
            <p>&copy; 2023 PEHN. All rights reserved.</p>
        </div>
    </div>
    </>
  )
}

export default footer
