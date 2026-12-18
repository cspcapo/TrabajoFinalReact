import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./componentes/Layout/Layout";
import Gestion from "./componentes/Gestion/Gestion";
import ItemListContainer from "./componentes/ItemListContainer/ItemListContainer";
import EquipoContainer from "./componentes/EquipoContainer/EquipoContainer";
import ItemDetalle from "./componentes/Itemdetalle/Itemdetalle";
import Carrito from "./componentes/Carrito/Carrito";
import Login from "./componentes/Login/Login";
import Registro from "./componentes/Registro/Registro";
import RutaProtegida from "./componentes/RutaProtegida/RutaProtegida";
import GestionCupones from "./componentes/GestionCupones/GestionCupones"; // NUEVO
import RutaAdmin from "./componentes/RutaAdmin/RutaAdmin";

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Navigate to="/inicio" replace />} />

                {/* ─── Rutas públicas ─── */}
                <Route
                    path="/inicio"
                    element={
                        <ItemListContainer
                            titulo="Productos en Oferta"
                            filtro={{ campo: "oferta", valor: true }}
                        />
                    }
                />
                <Route
                    path="/productos"
                    element={<ItemListContainer titulo="Todos los Productos" />}
                />
                <Route path="/producto/:id" element={<ItemDetalle />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/nosotros" element={<EquipoContainer />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />

                {/* ─── Rutas protegidas (solo perfil admin) ─── */}
                <Route
                    path="/gestion"
                    element={
                        <RutaAdmin>
                            <Gestion />
                        </RutaAdmin>
                    }
                />
                <Route
                    path="/cupones"
                    element={
                        <RutaAdmin>
                            <GestionCupones />
                        </RutaAdmin>
                    }
                />

                <Route path="*" element={<h1>Página No encontrada</h1>} />
            </Route>
        </Routes>
    );
}

export default App;