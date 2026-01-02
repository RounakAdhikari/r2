import { useState } from "react";
import axios from "axios";
import "./form.css";
export default function NavLogin({closeLogin, onSendName}){
    
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/auth/login",
        { name, password },
        { withCredentials: true }
      );
      setMessage(res.data.message);

      // inform parent of successful login
       onSendName(name);

      // close the login form
        closeLogin();
    
    } catch (err) {
      setMessage(err.response?.data?.message || "Error logging in");
    }
  };
  
    return (
        <div className="form-container">
            
            <div className="heading-close">
                <h1 className="form-heading">Login</h1>
                <button className="close-button" onClick={closeLogin}>X</button>
            </div>
            <input className="input-field"
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            />
            <br></br>

            <input className="input-field"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />
            <br></br>


            <button className="submit-button" onClick={handleLogin}>Submit</button>
            <p className="response-message">{message}</p>
            
        </div>
  );
}

        


