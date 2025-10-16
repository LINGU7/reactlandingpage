import React from 'react'
import './filters.css'
import { useNavigate } from 'react-router-dom'
import google from 'C:/Users/lingu/OneDrive/Documents/React/React task -3/task3/src/components/Google img.png'


export function Filters() {
  const navigate = useNavigate();
  return (
    <div style={{position:'fixed', bottom: '30px', right: '40px'}}>
      <button className='Filters' onClick={() => navigate('/filtersoption')}>Filters</button>
    </div>
  );
}
 
 
 export function Filtersoption() {
   return (
     <div className='Filtersoption'>
      <h3><input type='checkbox'/>Beach</h3>
          <h3><input type='checkbox'/>Mountains</h3>
              <h3><input type='checkbox'/>City</h3>
                  <h3><input type='checkbox' onClick={() =>{}}/>All</h3>

     </div>
   )
 }


export function Login() {
  return (
    <div> <center>
      <h1>Login page</h1><br/><br/>

     <label><h3>Username:</h3></label>
     <input type='text' placeholder='Enter your Name' style={{height:'25px',width:'180px'}}> 
     </input><br/><br/><br/>
     <h3>Password:</h3>
     <input type='password' placeholder='Enter your password' style={{height:'25px',width:'180px',}}></input><br/><br/>
     <h4>or</h4><br/>
     <button style={{width: '180px',height:'40px', paddingLeft: '25px',borderRadius: '5px',borderColor: 'white'}}>Sign in with Google</button>
     <img src={google} style={{height: '35px', position: 'fixed' ,right: '890px',bottom: '238px',}}></img>
     </center>
    </div>
  )
}

 
 
 
 
