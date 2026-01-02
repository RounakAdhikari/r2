import {  useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.webp";
import "./Navbar.css";
import NavLogin from "./navcomponents/NavLogin.jsx";
import NavSignup from "./navcomponents/NavSignup.jsx";


function Navbar(){
    const [activeform, setActiveform] = useState(null);
      const [userName,setUserName] =useState(null);
    
        function isUserActive(userName){
            if (userName){
                userActive=true;
            }
        }
      return(
          <nav className="navbar">
        
            <div className="logo-container">
                <img className="logo" src ={logo} alt="Logo"  width={150} height={150}/>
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
                    {activeform ==='login' && <NavLogin onSendName={(name)=>setUserName(name)} closeLogin={() => setActiveform(null)}/>}
                    {activeform ==='signup' && <NavSignup closeSignup={() => setActiveform(null)}/>}
                </div>
            )}
                
               {userName && <h2 className="welcome-message">welcome {userName}</h2>}
               {isUserActive(userName)}
        </nav>
    );
}
export default Navbar;