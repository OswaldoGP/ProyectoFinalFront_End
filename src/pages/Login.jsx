import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import Swal from "sweetalert2";
import Contexto from "../context/Contexto";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { login } = useContext(Contexto);
  const navegacion = useNavigate();
  const API = import.meta.env.VITE_API_URL;

  const validacion = {
    usuario: {
      required: "El campo usuario es requerido!",
    },
    password: {
      required: "El campo contraseña es requerido!",
    },
  };

  const onSubmit = (data) => {
    fetch(`${API}login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ usuario: data.usuario, password: data.password }),
    })
      .then((respuesta) => respuesta.json())
      .then((respuestaJson) => {
        if (respuestaJson.status) {
          login(respuestaJson);
          Swal.fire({
            icon: "success",
            title: "Acceso correcto!",
            text: "Estas siendo redirigido...",
            timer: 1500,
            showConfirmButton: false,
          });
          navegacion("/", { replace: true });
        } else {
          Swal.fire({
            icon: "error",
            title: "No se pudo entrar",
            text: respuestaJson.message || "Usuario o contraseña incorrectos",
          });
        }
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Sin conexión",
          text: "No se pudo conectar con la API. ¿Está corriendo Laravel?",
        });
      });
  };

  return (
    <div className="pantalla-centro">
      <form onSubmit={handleSubmit(onSubmit)} className="tarjeta">
        <h1 className="titulo">Iniciar sesión</h1>

        <label htmlFor="usuario">Usuario</label>
        <input
          id="usuario"
          type="text"
          className="form-control"
          {...register("usuario", validacion.usuario)}
        />
        {errors.usuario && <p className="error">{errors.usuario.message}</p>}

        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          className="form-control"
          {...register("password", validacion.password)}
        />
        {errors.password && <p className="error">{errors.password.message}</p>}

        <button type="submit" className="btn btn-morado w-100 mt-3">
          Entrar
        </button>
        <NavLink to="/registro" className="btn btn-morado-borde w-100 mt-2">
          Registrarse
        </NavLink>
      </form>
    </div>
  );
};

export default Login;
