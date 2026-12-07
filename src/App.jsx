import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Libros from "./pages/Libros";
import Error from "./pages/Error";
import RutaPrivada from "./components/RutaPrivada";
import RutaPublica from "./components/RutaPublica";

const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RutaPrivada>
            <Libros />
          </RutaPrivada>
        }
      />
      <Route
        path="/login"
        element={
          <RutaPublica>
            <Login />
          </RutaPublica>
        }
      />
      <Route
        path="/registro"
        element={
          <RutaPublica>
            <Registro />
          </RutaPublica>
        }
      />
      <Route path="*" element={<Error />} />
    </Routes>
  );
};

export default App;
