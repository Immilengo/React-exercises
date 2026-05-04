import "../style/Config.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SETTINGS_KEY = "app_settings";

const DEFAULT_SETTINGS = {
  theme: "light",
  fontSize: "medium",
  showText: true,
};

function applySettings(settings) {
  const body = document.body;

  body.style.backgroundColor = settings.theme === "dark" ? "#111827" : "#f4f6f8";
  body.style.color = settings.theme === "dark" ? "#f9fafb" : "#1f2937";

  const sizes = {
    small: "14px",
    medium: "16px",
    large: "18px",
  };

  body.style.fontSize = sizes[settings.fontSize] || sizes.medium;
}

function Config() {
  const nav = useNavigate();
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem(SETTINGS_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  useEffect(() => {
    applySettings(settings);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  function resetAll() {
    localStorage.removeItem(SETTINGS_KEY);
    setSettings(DEFAULT_SETTINGS);
  }

  return (
    <div className="config auth-container">
      <div className="card config-card">
        <h1>Configurações</h1>

        <button
          onClick={() =>
            setSettings((prev) => ({
              ...prev,
              theme: prev.theme === "light" ? "dark" : "light",
            }))
          }
        >
          {settings.theme === "light" ? "Fundo escuro / Texto claro" : "Fundo claro / Texto escuro"}
        </button>

        <select
          value={settings.fontSize}
          onChange={(e) =>
            setSettings((prev) => ({ ...prev, fontSize: e.target.value }))
          }
        >
          <option value="small">Pequena</option>
          <option value="medium">Média</option>
          <option value="large">Grande</option>
        </select>

        <button
          onClick={() =>
            setSettings((prev) => ({ ...prev, showText: !prev.showText }))
          }
        >
          {settings.showText ? "Ocultar texto" : "Mostrar texto"}
        </button>

        {settings.showText ? (
          <p className="info-text">Este texto pode ser ocultado nas configurações.</p>
        ) : null}

        <button onClick={resetAll}>Reset Geral</button>
        <button onClick={() => nav("/menu")}>Voltar ao Menu</button>
      </div>
    </div>
  );
}

export default Config;
