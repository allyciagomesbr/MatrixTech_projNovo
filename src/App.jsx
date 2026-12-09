
import { Routes, Route, Link } from 'react-router-dom';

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
                        <main className="home-page">
                            <section className="home-content">

                                <span className="home-tag">
                                    BEM-VINDO À LINDA FASHION
                                </span>

                                <h2 className="home-title">
                                    Encontre seu estilo,
                                    <span> vista sua personalidade.</span>
                                </h2>

                                <p className="home-description">
                                    Descubra nossas peças e encontre roupas
                                    que combinam com você. Explore nossa
                                    coleção e escolha seus favoritos!
                                </p>

                                <Link to="/roupas" className="btn-rosa home-button">
                                    Explorar roupas
                                </Link>

                            </section>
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
