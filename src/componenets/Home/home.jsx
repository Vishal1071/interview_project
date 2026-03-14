
import { IoIosArrowRoundForward } from "react-icons/io";
import { LuArrowLeftFromLine } from "react-icons/lu";
import { TiThListOutline } from "react-icons/ti";
import './home.css'

const data = [
    {
        title: 'Risk Management',
        text: "Describe the service and  how customers or clients  can benefit from it."
    },
    {
        title: 'Risk Management',
        text: "Describe the service and  how customers or clients  can benefit from it."
    },
    {
        title: 'Risk Management',
        text: "Describe the service and  how customers or clients  can benefit from it."
    },
    {
        title: 'Risk Management',
        text: "Describe the service and  how customers or clients  can benefit from it."
    },
    {
        title: 'Risk Management',
        text: "Describe the service and  how customers or clients  can benefit from it."
    },
    {
        title: 'Risk Management',
        text: "Describe the service and  how customers or clients  can benefit from it."
    },
]

const home = () => {
  return (
    <>
    <div className='back-img'>
        <div className='img-text'>
            <h1>Your Dedicated Partner</h1>
            <h1>In Business Transformation</h1>
            <p>Guiding You Towards Unprecedented Success with Proven Strategies</p>
            <span>
                <span className='span'>Contact Us <IoIosArrowRoundForward /></span>
            </span>
        </div>
    </div>

    <div className='second-div'>
        <div className='vidio'>
            <iframe width="100%" height="100%" src="https://www.youtube.com/embed/ZsbxCdWN-7Q?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&loop=1&playlist=ZsbxCdWN-7Q" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
        <div className='second-text'>
            <h1>Who We Are</h1>
            <p>This is the space to introduce visitors to the business or brand. Briefly explain who's behind it, what it does and what makes it unique. Share its core values and what this site has to offer. </p>
            <span>Meet The Team<IoIosArrowRoundForward /></span>
        </div>
    </div>

    <div className='second-div'>
        <div className='second-text'>
            <h1>Industries</h1>
            <p><LuArrowLeftFromLine /> Financial Services and Banking</p>
            <p><LuArrowLeftFromLine /> Technology and Software</p>
            <p><LuArrowLeftFromLine /> Manufacturing</p>
            <p><LuArrowLeftFromLine /> Healthcare</p>
            <p><LuArrowLeftFromLine /> Energy</p>
        </div>
        <div className='vidios'>
            <iframe width="100%" height="100%" src="https://www.youtube.com/embed/ZsbxCdWN-7Q?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&loop=1&playlist=ZsbxCdWN-7Q" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
    </div>

    <div className='third-div'>
        <div className='third-div-text'>
            <h1>Explore Our Solutions</h1>
            <p>This is the space to introduce visitors to the business or brand. Briefly explain who's behind it, what it does and what makes it unique. Share its core values and what this site has to offer.</p>
        </div>

        <div className='card'>
            {data.map((item, index) => (
                <div className='card-item' key={index}>
                    <div className='card-text'>
                    <h1>{item.title}</h1>   
                    <p>{item.text}</p>
                    </div>
                    <div className='card-icon'>
                    <span><TiThListOutline /></span>
                    </div>
                </div>
            ))}

        </div>
    </div>

    <div className='bg-colore'>

    <div className='fourth-div'>
        <div className='fourth-div-text'>
            <h1>Stay Ahead With Expert Knowledge</h1>
            <p>This is the space to introduce visitors to the business or brand. Briefly explain who's behind it, what it does and what makes it unique. Share its core values and what this site has to offer. </p>
        </div>

        <div className='row'>
            <div className='img-and-text'>
                <img src="https://static.wixstatic.com/media/c837a6_10bcc1ab860049dbb7436d27423ef5f7~mv2.jpg/v1/fill/w_500,h_300,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_10bcc1ab860049dbb7436d27423ef5f7~mv2.jpg" alt='' />
            </div>
            <div className='back-img-text'>
                <p>Aug 20, 2024</p>
                <h1>Building Strong Teams</h1>
                <p>Best Practices in Human Resources Excellence Create a blog post subtitle that summarizes your post in a few...</p>
            </div>
        </div>
        <div className='button'>
           <span>Our insights<IoIosArrowRoundForward /></span>    
        </div>
        
    </div>

    <div className='fifth-div'>
        <h1>The Perfect Customer Experience</h1>

        <div className='cards'>
            <div className='cardA'>
                <p>“This is the space to share a review from one of the business's clients or customers.”</p>

                <span><TiThListOutline /> Poul Gingere</span>
            </div>
            <div className='cardA'>
                <p>“Use this space to share a testimonial quote about the business, its products or its services. Insert a quote from a real customer or client here to build trust and win over site visitors.”</p>
                <span><TiThListOutline /> Poul Gingere</span>
            </div>
            <div className='cardA'>
                <p>“This is the space to share a review from one of the business's clients or customers.”</p>
                <span><TiThListOutline /> Poul Gingere</span>
            </div>
        </div>
    </div>



</div>
    </>
  )
}

export default home
