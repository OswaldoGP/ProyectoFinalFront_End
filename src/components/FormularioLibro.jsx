import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { GENEROS, ANIOS } from "../datos/catalogos";

// Modal con el formulario. Sirve para AGREGAR (libro = null) y para EDITAR (libro = {...})
const FormularioLibro = ({ libro, autores, alGuardar, alCerrar }) => {
  const editando = Boolean(libro);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    // Si es edición, el formulario arranca con los datos del libro
    defaultValues: {
      titulo: libro?.titulo ?? "",
      autor: libro?.autor ?? "",
      genero: libro?.genero ?? "",
      anio_publicacion: libro?.anio_publicacion
        ? String(libro.anio_publicacion)
        : "",
    },
  });

  // Si el libro trae un género o año que no está en las listas, lo agregamos para no perderlo
  const generos =
    libro?.genero && !GENEROS.includes(libro.genero)
      ? [...GENEROS, libro.genero]
      : GENEROS;
  const anios =
    libro?.anio_publicacion && !ANIOS.includes(Number(libro.anio_publicacion))
      ? [...ANIOS, Number(libro.anio_publicacion)]
      : ANIOS;

  const validacion = {
    titulo: { required: "El título es requerido!" },
    autor: { required: "El autor es requerido!" },
    genero: { required: "Selecciona un género" },
  };

  // Cerrar con la tecla Escape
  useEffect(() => {
    const teclado = (e) => e.key === "Escape" && alCerrar();
    window.addEventListener("keydown", teclado);
    return () => window.removeEventListener("keydown", teclado);
  }, [alCerrar]);

  const onSubmit = async (data) => {
    const cuerpo = {
      titulo: data.titulo.trim(),
      autor: data.autor.trim(),
      genero: data.genero,
      anio_publicacion: data.anio_publicacion
        ? Number(data.anio_publicacion)
        : null,
    };
    await alGuardar(cuerpo);
  };

  return (
    <div className="modal-fondo" onClick={alCerrar}>
      <form
        className="modal-caja"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2 className="subtitulo">{editando ? "Editar libro" : "Nuevo libro"}</h2>

        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          type="text"
          className="form-control"
          {...register("titulo", validacion.titulo)}
        />
        {errors.titulo && <p className="error">{errors.titulo.message}</p>}

        <label htmlFor="autor">Autor</label>
        <input
          id="autor"
          type="text"
          list="lista-autores"
          placeholder="Escribe o elige uno existente"
          className="form-control"
          {...register("autor", validacion.autor)}
        />
        <datalist id="lista-autores">
          {autores.map((a) => (
            <option key={a} value={a} />
          ))}
        </datalist>
        {errors.autor && <p className="error">{errors.autor.message}</p>}

        <div className="row">
          <div className="col-md-6">
            <label htmlFor="genero">Género</label>
            <select
              id="genero"
              className="form-select"
              {...register("genero", validacion.genero)}
            >
              <option value="">Selecciona...</option>
              {generos.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            {errors.genero && <p className="error">{errors.genero.message}</p>}
          </div>

          <div className="col-md-6">
            <label htmlFor="anio">Año de publicación</label>
            <select
              id="anio"
              className="form-select"
              {...register("anio_publicacion")}
            >
              <option value="">Sin especificar</option>
              {anios.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="d-flex gap-2 mt-4">
          <button
            type="button"
            className="btn btn-morado-borde w-100"
            onClick={alCerrar}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-morado w-100"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Guardando..." : editando ? "Guardar cambios" : "Agregar"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormularioLibro;
