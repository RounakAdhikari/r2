import { useState } from "react";
import { Routes,Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar.jsx";
import ViewCandleStick from "./components/candlecompoents/ViewCandleStick.jsx";
import Home from "./pages/Home.jsx";

export default function App() {

  const [isLoggedIn,setIsLoggedIn]=useState(false);
  return (
    <>
      <Navbar onLoginSuccess={()=>setIsLoggedIn(true)}/>
      <Routes>
      <Route path ='/'element={<Home isLoggedIn/>}/>
       
      
      </Routes>
    </>
  );
}
