import React from 'react'
import { replace, useNavigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../app.css'



function Register() {
 const nav = useNavigate();
 const handleClick = (e)=>{
    e.preventDefault()
    nav('/Login',{replace:true})
}

  return (
    <div className='mainContainer'>
    <div className='divRegister'>
        <h3>Registration</h3>
        <form className='form'>
           <label>First name : <input type="text"  /></label> <br/>
           <label>Last name : <input type="text" /></label> <br/>
           <label>Username : <input type="text" /></label> <br/>
           <label>Password: <input type="text" /></label> <br/> 
           <div>
           <input type="submit" value={'Register'} className='but' onClick={handleClick}/>
           <input type="reset" value={'Clear'} className='but'/>
           </div>
        </form>
    </div>
    </div>
  )
}

export default Register