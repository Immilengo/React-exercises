import "../style/Menu.css";
import { useNavigate } from "react-router-dom";

function Menu() {
  const nav = useNavigate();
  const username = localStorage.getItem("logged_user") || "utilizador";

  function logout() {
    localStorage.removeItem("is_authenticated");
    localStorage.removeItem("logged_user");
    nav("/");
  }

  return (
    <div className="menu-page auth-container">
      <div className="card menu-card">
        <h1>Menu Inicial</h1>
        <p>Bem-vindo, {username}.</p>

        <button onClick={() => nav("/produto")}>Produtos</button>
        <button onClick={() => nav("/configuracao")}>Configurações</button>
        <button onClick={logout}>Sair</button>
      </div>
    </div>
  );
}

export default Menu;
