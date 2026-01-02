import {  useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.webp";
import "./Navbar.css";
import NavLogin from "./navcomponents/NavLogin.jsx";
import NavSignup from "./navcomponents/NavSignup.jsx";


export default function Navbar({onLoginSuccess}){
    const [activeform, setActiveform] = useState(null);
    const [userName,setUserName] =useState(null);

    function handleLoginSuccess(name){
        setActiveform(null); //closes the form
        setUserName(name); //sets the name from child into parent
        onLoginSuccess(); //tells the parent to rerender component
    }

      return(
          <nav className="navbar">
        
            <div className="logo-container">
                <img className="logo" src ={logo} alt="Logo"/>
            </div>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
            </div>

            {!userName &&<div className="nav-buttons">        
                        <button onClick={() => setActiveform('login')}>Login</button>
                        <button onClick={() => setActiveform('signup')}>SignUp</button>
                    
            </div>}
            
            {activeform && (
                <div className="form-container-container">
                    {activeform ==='login' && <NavLogin onSendName={handleLoginSuccess} closeLogin={() => setActiveform(null)}/>}
                    {activeform ==='signup' && <NavSignup closeSignup={() => setActiveform(null)}/>}
                </div>
            )}
                
               {userName && <h2 className="welcome-message">Welcome {userName}</h2>}
        </nav>  
    );
}

/* 

Parent: Navbar
Child:Navlogin

navbar returns navlogin if activeform is 'login'

    navbar sends a callback function (prop) onSendName which calls a function handlelogin sucess with the parameter of name
    the function then uses the name to set the userName from child and tells the app a login is sucessful and closes the form    
*/