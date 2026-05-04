import { useState } from "react";

export default function Perfil(){
    const [user,setUser] = useState({nome:"",idade:0});
     function saveUser(e){
        setUser({...user, nome: e.target.value})
     }

     return(
        <div>
            <input type="text" value={user.nome} onChange={saveUser} />            
        </div>
     );
}