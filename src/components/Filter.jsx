import { useState } from "react";
import './Filter.css';

function Filter(){
    const [elemento, setElemento] = useState("");
    const list = ["Abacate","Banana","Batata","Figo"]

    const filtrados = list.filter(item => item.toLowerCase().includes(elemento.toLowerCase()))

    return(
        <div className="search">
            <input type="text" onChange={(e) => setElemento(e.target.value)} />
            {filtrados.map((value,key)=>(
                <ul>
                    <li key={key}>{value}</li>
                </ul>
            ))}
        </div>
    );
}

export default Filter;