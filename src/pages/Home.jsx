import ViewCandleStick from "../components/candlecompoents/ViewCandleStick";
import MessageContainer from "../components/messagecontainer/MessageContainer";
import "./Home.css"
 export default function Home(isLoggedIn){
    return(
        <div className="homepage-layout">
            
            <ViewCandleStick/>
            <MessageContainer/>
        </div>
        
    );
 }