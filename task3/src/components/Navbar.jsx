import React from 'react'
import '../index.css'
import './Navicons.css'
import bgimg from 'C:/Users/lingu/OneDrive/Documents/React/React task -3/task3/src/components/Background img.jpg'
import { useNavigate } from 'react-router-dom'




export default function Navbar() {
  const navigate = useNavigate()
  return (
   <center> <div >{
      <ul className='navbar'>
        <li onClick={() => navigate('/home')} className='home'><h2 style={{cursor: 'pointer', }}>Home</h2></li>
        <li onClick={() => navigate('/about')}><h2 style={{cursor: 'pointer'}}>About</h2></li>
        <li onClick={() => navigate('/contact')}><h2 style={{cursor: 'pointer'}}>Contact</h2></li>
        <li onClick={() => navigate('/destinations')}><h2 style={{cursor: 'pointer'}}>Destinations</h2></li>
        <li onClick={() => navigate('/careers')}><h2 style={{cursor: 'pointer'}}>Careers</h2></li>
        <li onClick={() => navigate('/login')}><h2 style={{cursor: 'pointer'}}>Login</h2></li>
      </ul>}
      
    </div></center>
  )
}
