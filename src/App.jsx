
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Roupas from './pages/Roupas';
import Carrinho from './pages/Carrinho';
import CadastrarRoupa from './pages/CadastrarRoupa';
import EditarRoupa from './pages/EditarRoupa';

import './App.css';

function App() {
    return (
        <>
            <Header />

            <Routes>
                <Route
                    path="/"
                    element={
                        <main>
                            <h2>Bem-vindo à Matrix Tech!</h2>
                            <p>Encontre suas peças favoritas aqui.</p>
                        </main>
                    }
                />

                <Route
                    path="/roupas"
                    element={<Roupas />}
                />

                <Route
                     path="/carrinho"
                     element={<Carrinho />}
                />

                <Route
                    path="/cadastrar-roupa"
                    element={<CadastrarRoupa />}
                />

                <Route
                    path="/editar-roupa/:id"
                    element={<EditarRoupa />}
/>
            </Routes>
        </>
    );
}

export default App;
