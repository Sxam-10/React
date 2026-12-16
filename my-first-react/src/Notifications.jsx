import React, { useState } from "react";

function Notifications(){
    const [show, setShow] = useState(false);
    return(
        <div>
            <h1>Notification</h1>
            <button onClick={()=> setShow(!show)}>
                Toggle Notification
            </button>

            {show &&(
                <h2>You have a Notification</h2>
            )}
        </div>
    )
}

export default Notifications