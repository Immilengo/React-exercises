import { useState } from "react";

function Botao(){
    const [loading, setLoading] = useState(false);

    function enviar(){
        setLoading(true)

        setTimeout(()=>{
            setLoading(false)
        }, 2000);
    }
    return(
        <button onClick={enviar}>
            {loading ? "Carregando...":"Enviar"}
        </button>
    );
}

export default Botao;