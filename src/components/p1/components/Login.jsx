import "../style/Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const DEFAULT_USER = {
  username: "immilengo",
  password: "123456",
};

export default function Login() {
  const [userName, setUserName] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  function ensureUser() {
    const savedUser = localStorage.getItem("auth_user_data");
    if (!savedUser) {
      localStorage.setItem("auth_user_data", JSON.stringify(DEFAULT_USER));
    }
  }

  function logar(e) {
    e.preventDefault();
    ensureUser();

    const stored = localStorage.getItem("auth_user_data");
    const user = stored ? JSON.parse(stored) : DEFAULT_USER;

    const validUser = userName.trim() === user.username;
    const validPassword = senha.trim() === user.password;

    if (validUser && validPassword) {
      localStorage.setItem("is_authenticated", "true");
      localStorage.setItem("logged_user", userName.trim());
      setErro("");
      navigate("/menu");
      return;
    }

    setErro("Credenciais inválidas.");
  }

  return (
    <div className="Login auth-container">
      <form className="card" onSubmit={logar}>
        <input
          type="text"
          placeholder="UserName"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        {erro ? <p className="erro">{erro}</p> : null}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
