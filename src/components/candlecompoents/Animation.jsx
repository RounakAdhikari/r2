import CandleStick from "./CandleStick";
export default function Animation(){
  return (
    <div className="animation" style={{display:"flex", justifyContent:"space-between", paddingLeft:"5%"}}>
      <CandleStick tos={"-50%"} hos={"40%"} toc={"-40%"} hoc={"10%"} bc ={"green"} y1={80} y2={70} dur={15} s1={0.3} s2={0.5}/>
      <CandleStick tos={"20%"} hos={"60%"} toc={"50%"} hoc={"20%"} bc ={"green"} y1={80} y2={30} dur={9} s1={0.5} s2={0.6}/>
      <CandleStick tos={"-40%"} hos={"20%"} toc={"-35%"} hoc={"5%"} bc ={"red"} y1={-10} y2={200} dur={11} s1={0.1} s2={0.5}/>
      <CandleStick tos={"15%"} hos={"60%"} toc={"50%"} hoc={"10%"} bc ={"green"} y1={-10} y2={80} dur={8} s1={0.5} s2={0.8}/>
      <CandleStick tos={"20%"} hos={"60%"} toc={"50%"} hoc={"20%"} bc ={"red"} y1={10} y2={-80} dur={14} s1={0.2} s2={0.7}/>
      <CandleStick tos={"20%"} hos={"60%"} toc={"50%"} hoc={"20%"} bc ={"red"} y1={80} y2={-40} dur={12} s1={0.5} s2={1}/>
      <CandleStick tos={"40%"} hos={"30%"} toc={"50%"} hoc={"5%"} bc ={"green"} y1={0} y2={-40} dur={10} s1={0.5} s2={1}/>
      <CandleStick tos={"20%"} hos={"60%"} toc={"50%"} hoc={"20%"} bc ={"green"} y1={80} y2={-70} dur={9} s1={0.5} s2={1}/>
      <CandleStick tos={"40%"} hos={"20%"} toc={"50%"} hoc={"10%"} bc ={"red"} y1={80} y2={20} dur={12} s1={0.5} s2={1}/>

    </div>
  );
}