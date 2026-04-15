import { useState } from "react";

const Mensaje = () => {
const [msg, setMsg]=useState("");
    return (
        <>
        <div>
        <h1>Hello My Friend {msg}</h1>
        <button className="btn btn-primary " onClick={()=>setMsg("(from changed state)")}>Presionar</button>
    </div>
    </>
    )
};

export default Mensaje;