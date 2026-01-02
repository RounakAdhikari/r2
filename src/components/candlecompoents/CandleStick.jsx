import {motion} from "framer-motion"
import { easeInOut } from "framer-motion"
import "./CandleStick.css"

export default function CandleStick({tos,hos,toc,hoc,bc,y1,y2,dur,s1,s2}){
  const col=bc==="green"? "#39ff14":"#ff1744"
  const glow = `0 0 5px ${col},0 0 10px ${col}, 0 0 15px ${col}`

  return(
    <div className="animation-container" style={{display:"flex",justifyContent:"space-between",paddingLeft:"2%"}}>
      <motion.div className="candlestick-wrapper" style={{position:"relative", width:"20",height:"30", backgroundColor:"white"}}
        animate={{scaleY:[s1,s2,s1],y:[y1,y2,y1]}}
        transition={{
          duration:dur,
          ease: easeInOut,
          repeat:Infinity,
      }}
      >
        <div className="stick" style={{
          position:"absolute",
          top:tos,
          left:"50%",
          width:1,
          height:hos,
          backgroundColor:"rgba(251, 251, 251, 0.27)",
          transform:"translateX(-50%)",
          boxShadow:"0 0 5px rgba(251, 251, 251, 0.27),0 0 10px rgba(251, 251, 251, 0.27) 0 0 20px rgba(251, 251, 251, 0.27) ",
          zIndex:0,
        }}
        
        />
        <div className="candle" style={{
          position:"absolute",
          top:toc,
          left:"50%",
          width:20,
          height:hoc,
          backgroundColor:col,
          transform:"translateX(-50%)",
          zIndex:1,
          boxShadow:glow,
        }}/>
      </motion.div>
      </div>
      
  );
}