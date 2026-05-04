import { useState } from "react";

function Tema() {
const [darkMode, setDarkMode] = useState(false);
return (
<div>
<button onClick={() => setDarkMode(!darkMode)}>
Mudar tema
</button>
<p>{darkMode ? "Modo escuro" : "Modo claro"}</p>
</div>
);
}

export default Tema;