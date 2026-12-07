import { NavLink } from "react-router-dom";

const Error = () => {
  return (
    <div className="pantalla-centro">
      <div className="tarjeta text-center">
        <h1 className="titulo">404</h1>
        <p>Esta página no existe.</p>
        <NavLink to="/" className="btn btn-morado w-100">
          Volver al inicio
        </NavLink>
      </div>
    </div>
  );
};

export default Error;
