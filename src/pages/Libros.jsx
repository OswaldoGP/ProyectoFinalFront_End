import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Contexto from "../context/Contexto";
import FormularioLibro from "../components/FormularioLibro";
import { GENEROS } from "../datos/catalogos";

const Libros = () => {
  const { usuario, logout } = useContext(Contexto);
  const navegacion = useNavigate();
  const API = import.meta.env.VITE_API_URL;

  const [libros, setLibros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [filtroGenero, setFiltroGenero] = useState("");
  // modal.libro = null → agregar | modal.libro = {...} → editar
  const [modal, setModal] = useState({ abierto: false, libro: null });

  // Con MongoDB el id viene como _id; con SQL vendría como id
  const obtenerId = (libro) => libro._id ?? libro.id;

  // GET /libros
  const cargarLibros = () => {
    setCargando(true);
    fetch(`${API}libros`, { headers: { Accept: "application/json" } })
      .then((respuesta) => respuesta.json())
      .then((datos) => setLibros(Array.isArray(datos) ? datos : []))
      .catch(() =>
        Swal.fire({
          icon: "error",
          title: "Sin conexión",
          text: "No se pudieron cargar los libros.",
        })
      )
      .finally(() => setCargando(false));
  };

  useEffect(() => {
    cargarLibros();
  }, []);

  // POST /libros (nuevo) o PUT /libros/:id (editar)
  const guardar = async (cuerpo) => {
    const libroEditado = modal.libro;
    const id = libroEditado ? obtenerId(libroEditado) : null;
    const url = id ? `${API}libros/${id}` : `${API}libros`;

    try {
      const respuesta = await fetch(url, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(cuerpo),
      });
      const respuestaJson = await respuesta.json();

      if (!respuesta.ok) {
        Swal.fire({
          icon: "error",
          title: "No se pudo guardar",
          text: respuestaJson.errors
            ? Object.values(respuestaJson.errors).flat().join(" ")
            : respuestaJson.message || "Revisa los datos",
        });
        return;
      }

      setModal({ abierto: false, libro: null });
      cargarLibros();
      Swal.fire({
        icon: "success",
        title: id ? "Libro actualizado!" : "Libro agregado!",
        timer: 1400,
        showConfirmButton: false,
      });
    } catch {
      Swal.fire({
        icon: "error",
        title: "Sin conexión",
        text: "No se pudo conectar con la API.",
      });
    }
  };

  // DELETE /libros/:id  (responde 204, sin cuerpo)
  const eliminar = (libro) => {
    Swal.fire({
      icon: "warning",
      title: "¿Eliminar libro?",
      text: libro.titulo,
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#6d3fc4",
    }).then((r) => {
      if (!r.isConfirmed) return;
      fetch(`${API}libros/${obtenerId(libro)}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      }).then(() => cargarLibros());
    });
  };

  const salir = () => {
    logout();
    navegacion("/login", { replace: true });
  };

  // Autores sin repetir (para sugerirlos en el formulario)
  const autores = [...new Set(libros.map((l) => l.autor).filter(Boolean))].sort();

  // Búsqueda por título o autor + filtro por género
  const texto = busqueda.trim().toLowerCase();
  const librosFiltrados = libros.filter((l) => {
    const coincideTexto =
      !texto ||
      (l.titulo || "").toLowerCase().includes(texto) ||
      (l.autor || "").toLowerCase().includes(texto);
    const coincideGenero = !filtroGenero || l.genero === filtroGenero;
    return coincideTexto && coincideGenero;
  });

  return (
    <>
      <nav className="barra">
        <span className="barra-titulo">Libros</span>
        <span className="barra-usuario">
          {usuario?.usuario?.nombre || usuario?.usuario?.usuario || "Usuario"}
        </span>
        <button className="btn btn-morado-borde btn-sm" onClick={salir}>
          Salir
        </button>
      </nav>

      <div className="container py-4">
        <div className="tarjeta tarjeta-ancha">
          <div className="barra-herramientas">
            <input
              type="search"
              className="form-control"
              placeholder="Buscar por título o autor..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <select
              className="form-select"
              value={filtroGenero}
              onChange={(e) => setFiltroGenero(e.target.value)}
            >
              <option value="">Todos los géneros</option>
              {GENEROS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <button
              className="btn btn-morado"
              onClick={() => setModal({ abierto: true, libro: null })}
            >
              + Nuevo libro
            </button>
          </div>

          <p className="contador">
            Mostrando {librosFiltrados.length} de {libros.length} libros
          </p>

          {cargando ? (
            <p className="vacio">Cargando...</p>
          ) : librosFiltrados.length === 0 ? (
            <p className="vacio">
              {libros.length === 0
                ? "Aún no hay libros. Agrega el primero."
                : "Ningún libro coincide con la búsqueda."}
            </p>
          ) : (
            <div className="table-responsive">
              <table className="table tabla-morada align-middle">
                <thead>
                  <tr>
                    <th>Título</th>
                    <th>Autor</th>
                    <th>Género</th>
                    <th>Año</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {librosFiltrados.map((libro) => (
                    <tr key={obtenerId(libro)}>
                      <td>{libro.titulo}</td>
                      <td>{libro.autor}</td>
                      <td>
                        {libro.genero ? (
                          <span className="etiqueta">{libro.genero}</span>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td>{libro.anio_publicacion || "-"}</td>
                      <td className="text-end acciones">
                        <button
                          className="btn btn-morado btn-sm"
                          onClick={() => setModal({ abierto: true, libro })}
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-morado-borde btn-sm"
                          onClick={() => eliminar(libro)}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {modal.abierto && (
        <FormularioLibro
          libro={modal.libro}
          autores={autores}
          alGuardar={guardar}
          alCerrar={() => setModal({ abierto: false, libro: null })}
        />
      )}
    </>
  );
};

export default Libros;
