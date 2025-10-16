import React from 'react'
import Navbar from './components/Navbar'
import './index.css'
import {Home,About,Careers,Contact,Destinations} from './components/Navicons'
import { Route,Routes } from 'react-router-dom'
import { Goa,Bali,Munnar,Paris,Mannali } from './components/Destinations'
import {Filters,Filtersoption,Login} from './components/filters'



export default function App() {
  return (
    <>
   <Navbar />
   <Filters />
  
   
   

   <Routes>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/destinations' element={<Destinations/>}/>
      <Route path='/careers' element={<Careers/>}/>
      <Route path='/goa' element={<Goa/>}/>
      <Route path='/bali' element={<Bali/>}/>
      <Route path='/munnar' element={<Munnar/>}/>
      <Route path='/paris' element={<Paris/>}/>
      <Route path='/mannali' element={<Mannali/>}/>
      <Route path='/filtersoption' element={<Filtersoption/>}/>
      <Route path='/login' element={<Login/>}/>
   </Routes>
    </>
  )
}


