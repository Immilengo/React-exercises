import { useState } from "react";

function Listas(){
    const [lista, setLista] = useState([]);
    const [elemento, setElemento] = useState("");

    function handleElement(e){
        setElemento(e.target.value);
    }

    function addItens(){
        setLista([...lista, elemento]);
    }
    return(
        <div className="lista">
            <input type="text" value={elemento} onChange={handleElement} placeholder="Adiciona o novo elemento"/>

            <button onClick={addItens}>Adicionar</button>
            <ul>
                {lista.map((item,index)=>(
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

export default Listas;