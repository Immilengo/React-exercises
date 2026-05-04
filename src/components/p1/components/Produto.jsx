import "../style/Produto.css";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const PRODUCTS_KEY = "products_data";

export default function Produto() {
  const nav = useNavigate();
  const [nome, setNome] = useState("");
  const [id, setId] = useState("");
  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState(() => {
    const saved = localStorage.getItem(PRODUCTS_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(lista));
  }, [lista]);

  function addProduct() {
    const nomeLimpo = nome.trim();
    const idLimpo = id.trim();

    if (!nomeLimpo || !idLimpo) {
      return;
    }

    const exists = lista.some((item) => item.id === idLimpo);
    if (exists) {
      alert("Já existe um produto com este ID.");
      return;
    }

    setLista((prev) => [...prev, { nome: nomeLimpo, id: idLimpo }]);
    setNome("");
    setId("");
  }

  function deletar(idProduto) {
    setLista((prev) => prev.filter((item) => item.id !== idProduto));
  }

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return lista;

    return lista.filter(
      (item) =>
        item.nome.toLowerCase().includes(termo) ||
        item.id.toLowerCase().includes(termo)
    );
  }, [lista, busca]);

  return (
    <div className="produto auth-container">
      <div className="card product-card">
        <h1>Lista de Produtos</h1>

        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          type="text"
          placeholder="ID do produto"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <button onClick={addProduct}>Adicionar</button>

        <input
          type="text"
          placeholder="Buscar produto..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />

        {lista.length === 0 ? (
          <p className="empty">Lista Vazia</p>
        ) : (
          <ul className="product-list">
            {filtrados.map((item) => (
              <li key={item.id}>
                <span>
                  {item.nome} ({item.id})
                </span>
                <button className="delete-btn" onClick={() => deletar(item.id)}>
                  Apagar
                </button>
              </li>
            ))}
          </ul>
        )}

        <button onClick={() => nav("/menu")}>Voltar ao Menu</button>
      </div>
    </div>
  );
}
