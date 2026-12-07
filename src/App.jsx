import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Layout from "./componentes/Layout/Layout";
import ItemListContainer from "./componentes/ItemListContainer/ItemListContainer";

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                {/* Redirige la raíz a /inicio */}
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
                <Route path="*" element={<h1>Página No encontrada</h1>} />
            </Route>
        </Routes>
    );
}

export default App;