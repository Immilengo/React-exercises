import React from "react";
import './Form.css'
import { useState,useEffect } from "react";


export default function Form(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassWord] = useState("");

    const clicado = () =>{
       alert("Seja Bem-Vindo " + name)
       alert("Este é o seu Email: "+ email)
       alert("Sua senha: "+ password)
    }

    return(
        <div className="form">
            <form action="">
                <input type="text" 
                placeholder="Type your name" 
                onChange= { (e) => setName(e.target.value)}/>

                <input type="email" 
                onChange={(event) => setEmail(event.target.value)} />

                <input type="password" name="password" placeholder="PassWord Here"
                onChange={(e)=>setPassWord(e.target.value)} />

                <input id="butt" type="button" value="Send" onClick={clicado}/>
            </form>
            <h1>{name}-{email}-{password}</h1>
        </div>

    );

}