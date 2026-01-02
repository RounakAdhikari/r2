import "./MessageContainer.css"
export default function MessageContainer(){
    return(
        <div className="message-container">
            
            <div className="message-box">
                <h2 className="message-heading">SIGNUP</h2>
                <text className="message-text">Signup To The Site </text>
            </div>
            
            <div className="message-box">
                <h2 className="message-heading">CHOOSE</h2>
                <text className="message-text">Choose The Stock </text>
            </div>

            <div className="message-box">
                <h2 className="message-heading">PREDICT</h2>
                <text className="message-text">Predict  That Stock </text>
            </div>

             
            
        </div>
    );
}