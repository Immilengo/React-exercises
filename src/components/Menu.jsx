import { useState } from "react";

function Menu(){
    const [abrir, setAbrir] = useState(false)

    return(
        <div>
            <h1>Clica para Abrir/Fechar Menu</h1>
            <button onClick={() => setAbrir(!abrir)}>
                Menu
            </button>
            {abrir && <p>Menu Aberto</p>}
        </div>
    );
}

export default Menu;