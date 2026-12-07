import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Registro = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navegacion = useNavigate();
  const API = import.meta.env.VITE_API_URL;

  const validacion = {
    nombre: {
      required: "El campo nombre es requerido!",
    },
    usuario: {
      required: "El campo usuario es requerido!",
      minLength: { value: 3, message: "Mínimo 3 caracteres" },
    },
    password: {
      required: "El campo contraseña es requerido!",
      minLength: { value: 6, message: "Mínimo 6 caracteres" },
    },
    confirmar: {
      required: "Confirma tu contraseña!",
      validate: (valor) =>
        valor === watch("password") || "Las contraseñas no coinciden",
    },
  };

  const onSubmit = (data) => {
    fetch(`${API}registro`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        nombre: data.nombre,
        usuario: data.usuario,
        password: data.password,
      }),
    })
      .then((respuesta) => respuesta.json())
      .then((respuestaJson) => {
        if (respuestaJson.status) {
          Swal.fire({
            icon: "success",
            title: "Registro correcto!",
            text: "Ahora inicia sesión",
          });
          navegacion("/login", { replace: true });
        } else {
          Swal.fire({
            icon: "error",
            title: "No se pudo registrar",
            text: respuestaJson.message || "Revisa los datos",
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
        <h1 className="titulo">Crear cuenta</h1>

        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          type="text"
          className="form-control"
          {...register("nombre", validacion.nombre)}
        />
        {errors.nombre && <p className="error">{errors.nombre.message}</p>}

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

        <label htmlFor="confirmar">Confirmar contraseña</label>
        <input
          id="confirmar"
          type="password"
          className="form-control"
          {...register("confirmar", validacion.confirmar)}
        />
        {errors.confirmar && <p className="error">{errors.confirmar.message}</p>}

        <button type="submit" className="btn btn-morado w-100 mt-3">
          Registrarme
        </button>
        <NavLink to="/login" className="btn btn-morado-borde w-100 mt-2">
          Ya tengo cuenta
        </NavLink>
      </form>
    </div>
  );
};

export default Registro;
