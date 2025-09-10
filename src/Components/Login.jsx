import React from 'react'
import { useNavigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../app.css'



function Login() {
 const nav = useNavigate();
  const handleClick = (e)=>{
    e.preventDefault()
    nav('/Home',{replace: true})

  }
  return (
    <div className='mainContainer'>
    <div className='divLogin'>
        <h3>Login</h3>
        <form className='form'>
           <label>Username : <input type="text" /></label> <br/>
           <label>Password: <input type="text" /></label> <br/> 
           <div>
           <input type="submit" value={'Login'} className='but' onClick={handleClick}/>
           <input type="reset" value={'Clear'} className='but'/>
           </div>
        </form>
    </div>
    </div>
  )
}

export default Login