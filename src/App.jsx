import Navbar from "./components/navbar/Navbar.jsx";
import ViewCandleStick from "./components/candlecompoents/ViewCandleStick.jsx";
import { useState } from "react";

export default function App() {
  return (
    <>
      <Navbar/>
      <ViewCandleStick/>
    </>
  );
}
