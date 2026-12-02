import { Routes, Route } from "react-router-dom";
import "./App.css";
import Layout from "./componentes/Layout/Layout";
import ItemListContainer from "./componentes/ItemListContainer/ItemListContainer";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path='/'
          element={<h1>Inicio</h1>}
        />
        <Route
          path="/productos"
          element={<ItemListContainer />}
        />
        <Route 
	        path="*" 
	        element={<h1>Página No encontrada</h1>}
	      />
      </Route>
    </Routes>
  );
}

export default App;