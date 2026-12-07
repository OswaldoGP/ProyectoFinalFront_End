import { useContext } from "react";
import { Navigate } from "react-router-dom";
import Contexto from "../context/Contexto";

const RutaPublica = ({ children }) => {
  const { usuario } = useContext(Contexto);
  return usuario ? <Navigate to="/" replace /> : children;
};

export default RutaPublica;
