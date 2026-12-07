import { useContext } from "react";
import { Navigate } from "react-router-dom";
import Contexto from "../context/Contexto";

const RutaPrivada = ({ children }) => {
  const { usuario } = useContext(Contexto);
  return usuario ? children : <Navigate to="/login" replace />;
};

export default RutaPrivada;
