import { useState } from "react";
import Filter from "./Filter";

export default function Aba(){
    const [aba,setAba] = useState("");

    return(
        <div className="">
            <button onClick={()=>setAba("Home")}>Home</button>
            <button onClick={()=>setAba("About")}>About</button>

            {aba == "Home" && <h1>Home</h1>}
            {aba == "About" && <Filter />}
        </div>
    );
}