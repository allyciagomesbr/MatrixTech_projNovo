
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Roupas from './pages/Roupas';
import Carrinho from './pages/Carrinho';
import CadastrarRoupa from './pages/CadastrarRoupa';
import EditarRoupa from './pages/EditarRoupa';
import LoginGestao from './pages/LoginGestao';
import CadastrarGestao from './pages/CadastrarGestao';
import Login from './pages/Login';
import CadastrarUsuario from './pages/CadastrarUsuario';
import RotaProtegida from './components/RotaProtegida';

import './App.css';

function App() {
    return (
        <>
            <Header />

            <Routes>
                {/* Página inicial */}
                <Route
                    path="/"
                    element={
                        <main>
                            <h2>Bem-vindo à Matrix Tech!</h2>
                            <p>Encontre suas peças favoritas aqui.</p>
                        </main>
                    }
                />

                {/* Página pública */}
                <Route path="/roupas" element={<Roupas />} />

                {/* Autenticação pública */}
                <Route path="/login" element={<Login />} />

                <Route
                    path="/cadastro"
                    element={<CadastrarUsuario />}
                />

                <Route
                    path="/login-gestao"
                    element={<LoginGestao />}
                />

                {/* Rotas exclusivas do administrador */}
                <Route element={<RotaProtegida tipoPermitido="admin" />}>
                    <Route
                        path="/cadastrar-gestao"
                        element={<CadastrarGestao />}
                    />

                    <Route
                        path="/cadastrar-roupa"
                        element={<CadastrarRoupa />}
                    />

                    <Route
                        path="/editar-roupa/:id"
                        element={<EditarRoupa />}
                    />
                </Route>

                {/* Rotas exclusivas do cliente */}
                <Route element={<RotaProtegida tipoPermitido="cliente" />}>
                    <Route
                        path="/carrinho"
                        element={<Carrinho />}
                    />
                </Route>
            </Routes>
        </>
    );
}

export default App;
