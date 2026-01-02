import "./ViewCandleStick.css"
import Animation from "./Animation";
import StaticGraph from "./StaticGraph";
export default function ViewCandleStick(){
    return(
        
        <div className="graph-viewport">
            <div className="left-panel">
              <StaticGraph/>
            </div>
            <div className="right-panel">
                <Animation/>
            </div>
        </div>
    );
}