import { Routes, Route, Navigate } from "react-router-dom";
//import "./App.css";
import Layout from "./componentes/Layout/Layout";
import Gestion from "./componentes/Gestion/Gestion";
import ItemListContainer from "./componentes/ItemListContainer/ItemListContainer";
import EquipoContainer from "./componentes/EquipoContainer/EquipoContainer";
import ItemDetalle from "./componentes/Itemdetalle/Itemdetalle";
import Carrito from "./componentes/Carrito/Carrito";   // 👈 NUEVO

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Navigate to="/inicio" replace />} />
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
                <Route path="/carrito" element={<Carrito />} />   {/* 👈 NUEVO */}
                <Route path="/nosotros" element={<EquipoContainer />} />
                <Route path="/gestion" element={<Gestion />} />
                <Route path="*" element={<h1>Página No encontrada</h1>} />
            </Route>
        </Routes>
    );
}

export default App;