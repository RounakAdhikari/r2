import StaticCandle from "./StaticCandle";

export default function StaticGraph(){
    return(
    <div className="static-graph"style={{position:"relative", display:"flex", justifyContent:"space-between",paddingLeft:"2%"}}>
        <StaticCandle tos={"10%"} hos={"60%"} toc={"30%"} hoc={"30%"}  bc={"green"}/>
        <StaticCandle tos={"30%"} hos={"50%"} toc={"50%"} hoc={"20%"}  bc={"green"}/>
        <StaticCandle tos={"50%"} hos={"20%"} toc={"60%"} hoc={"5%"}  bc={"red"}/>
        <StaticCandle tos={"15%"} hos={"30%"} toc={"40%"} hoc={"20%"}  bc={"green"}/>
        <StaticCandle tos={"60%"} hos={"20%"} toc={"65%"} hoc={"2%"}  bc={"red"}/>
        <StaticCandle tos={"30%"} hos={"20%"} toc={"40%"} hoc={"35%"}  bc={"red"}/>
        <StaticCandle tos={"5%"} hos={"45%"} toc={"30%"} hoc={"10%"}  bc={"green"}/>
        <StaticCandle tos={"20%"} hos={"60%"} toc={"32%"} hoc={"25%"}  bc={"green"}/>
        <StaticCandle tos={"5%"} hos={"70%"} toc={"40%"} hoc={"30%"}  bc={"red"}/>
        <StaticCandle tos={"30%"} hos={"30%"} toc={"35%"} hoc={"5%"}  bc={"green"}/>
        <StaticCandle tos={"40%"} hos={"20%"} toc={"45%"} hoc={"10%"}  bc={"red"}/>


        
        
    </div>
    );
}