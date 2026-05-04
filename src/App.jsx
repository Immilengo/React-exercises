import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Login from "./components/p1/components/Login";
import Produto from "./components/p1/components/Produto";
import Menu from "./components/p1/components/Menu";
import Config from "./components/p1/components/Config";

function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("is_authenticated") === "true";

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/menu"
          element={
            <ProtectedRoute>
              <Menu />
            </ProtectedRoute>
          }
        />

        <Route
          path="/produto"
          element={
            <ProtectedRoute>
              <Produto />
            </ProtectedRoute>
          }
        />

        <Route
          path="/configuracao"
          element={
            <ProtectedRoute>
              <Config />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
