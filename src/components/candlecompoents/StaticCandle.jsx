export default function StaticCandle({tos,hos,toc,hoc,bc}){
    const col=bc ==="green"?"#39ff14":"#ff1744"
    const glow = `0 0 5px ${col},0 0 10px ${col}, 0 0 15px ${col}`
    return(
        <div className="static-candle" style={{
                position:"relative",
                width:20,
                height:350,
            }}>
                <div className="static-stick" style={{
                    position:"absolute",
                    top:tos,
                    left:"50%",
                    width:1,
                    height:hos,
                    backgroundColor:"rgba(251, 251, 251, 0.27)",
                    transform:"traslateX(-50%)",
                    zIndex:0,
                    boxShadow:"0 0 5px rgba(251, 251, 251, 0.27),0 0 10px rgba(251, 251, 251, 0.27) 0 0 20px rgba(251, 251, 251, 0.27) "
                }}/>

                <div
                    style={{
                            position:"absolute",
                            top:toc,
                            width: 20,
                            height:hoc ,
                            backgroundColor:col,
                            zIndex: 1,
                            boxShadow:glow,
                                
                        }}
        />

        </div>
        
    );
}