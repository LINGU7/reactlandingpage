import React from 'react'
import '../index.css'
import img1 from 'C:/Users/lingu/OneDrive/Documents/React/React task -3/task3/src/components/Dubaipic.jpg'
import { useNavigate, Link } from 'react-router-dom'
import './Navicons.css' 
import img2 from 'C:/Users/lingu/OneDrive/Documents/React/React task -3/task3/src/components/Bali.jpeg'
import img3 from 'C:/Users/lingu/OneDrive/Documents/React/React task -3/task3/src/components/JAIPUR.jpg'
import places from './json.jsx'



export  function Home() {
  
  return (
    <>
    <div>
      <div className='Dubai' >
        <center><h2 className='Quotes'>Spend your holiday less than $150</h2></center><br/><br/><br/>
        <img className='img1' src={img1}></img>
        <button className='img1_'>Book Now</button>
        <h3 style={{position: 'relative', left: '250px', bottom: '160px'}}>{places[0].name}<br/></h3>
        <h3 style={{position: 'relative', left: '210px',bottom: '168px'}}>{places[0].quotes}<br/></h3>
        <h3 style={{position: 'relative', left: '240px', bottom: '180px'}}>{places[0].money}</h3>
      </div>
      <div>
        <img  className='img2' src={img2}></img>
        <h3 style={{position:'relative', left: '790px',bottom: '678px'}}>{places[1].name}</h3>
        <h3 style={{position:'relative', left: '750px',bottom: '688px'}}>{places[1].quotes}</h3>
        <h3  style={{position:'relative', left: '775px',bottom: '698px'}}>{places[1].money}</h3>
        <button className='img2_'>Book Now</button>
      </div>
      <div>
        <img src={img3} className='img3'></img>
        <h3 style={{position: 'relative', left: '1330px',bottom: '1225px'}}>{places[2].name}</h3>
        <h3 style={{position:'relative',left: '1300px',bottom:'1235px'}}>{places[2].quotes}</h3>
        <h3 style={{position: 'relative',left: '1330px',bottom:'1245px'}}>{places[2].money}</h3>
        <button className='img3_'>Book Now</button>
        <input placeholder=' Search here' style={{height: '20px', borderRadius: '10px', className: 'Search'}}></input>
      </div>
    </div>
    </>
  )
}
export function About() {
  return (
    <div>
      <center><h3 style={{display: 'inline-grid', maxWidth: '500px', lineHeight: '40px'}}>Welcome to the website of  your ultimate gateway to the world’s most exciting destinations! We’re here to spark your wanderlust and help you uncover the hidden gems, iconic landmarks, and unforgettable adventures that make every journey worth taking.

From sun-soaked beaches to misty mountain trails, we bring you fresh insights, vibrant travel guides, and inspiration to explore beyond the ordinary. Whether you’re planning your next getaway or just daydreaming about your next adventure, we’ve got you covered with energy, passion, and real experiences.

Adventure starts here — so pack your curiosity and let’s explore the world together! 🌍🔥</h3> </center>   </div>
  )
}
  export function Contact() {
    return (
      <div style={{ textAlign: 'center' }}><h2>Contact Us</h2></div>
    )
  }
  export function Destinations() {
    const navigate = useNavigate();
    return (
      <div>
        <ul className='destinations'>
          <li><Link to="/goa"><h2>Goa</h2></Link></li>
          {/* <li onClick={() => navigate('/goa')}><h2 style={{cursor: 'pointer'}}>Goa</h2></li><br/> */}
          <li><Link to="/bali"><h2>Bali</h2></Link></li><br/>
          <li><Link to="/munnar"><h2>Munnar</h2></Link></li><br/>
          <li><Link to="/paris"><h2>Paris</h2></Link></li><br/>
          <li><Link to="/mannali"><h2>Mannali</h2></Link></li>
          </ul>
       </div>

    )
  }
  export function Careers() {
    return (
      <div style={{ textAlign: 'center' }}><h2>Careers</h2></div>
    )
  }
