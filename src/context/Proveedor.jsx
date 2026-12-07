import { useState } from "react";
import Contexto from "./Contexto";


const leerUsuario = () => {
  try {
    return JSON.parse(localStorage.getItem("usuario")) || null;
  } catch {
    return null;
  }
};

const Proveedor = ({ children }) => {
  const [usuario, setUsuario] = useState(leerUsuario);

  const login = (datos) => {
    localStorage.setItem("usuario", JSON.stringify(datos));
    setUsuario(datos);
  };

  const logout = () => {
    localStorage.removeItem("usuario");
    setUsuario(null);
  };

  return (
    <Contexto.Provider value={{ usuario, login, logout }}>
      {children}
    </Contexto.Provider>
  );
};

export default Proveedor;
