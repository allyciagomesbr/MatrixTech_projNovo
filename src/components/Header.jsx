
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header() {
    const navigate = useNavigate();

    const token = sessionStorage.getItem('token');
    const usuarioSalvo = sessionStorage.getItem('usuario');

    let usuario = null;

    try {
        usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) : null;
    } catch (erro) {
        console.error('Erro ao recuperar usuário:', erro);
        sessionStorage.removeItem('usuario');
        sessionStorage.removeItem('token');
    }

    function sair() {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('usuario');
        navigate('/');
    }

    return (
        <header className="header-matrix">
            <div className="container header-container">

                <Link to="/" className="brand-matrix">
                    Linda Fashionn
                </Link>

                <nav className="nav-matrix">
                    <Link to="/" className="nav-link-matrix">
                      Ínicio
                    </Link>

                    <Link to="/roupas" className="nav-link-matrix">
                        Roupas
                    </Link>

                    {!token || !usuario ? (
                        <>
                            <Link to="/login" className="nav-link-matrix">
                                Entrar
                            </Link>

                            <Link to="/cadastro" className="nav-link-matrix">
                                Cadastrar-se
                            </Link>

                            <Link to="/login-gestao" className="nav-link-matrix">
                                Área administrativa
                            </Link>
                        </>
                    ) : (
                        <>
                            {usuario.tipo === 'cliente' && (
                                <Link to="/carrinho" className="nav-link-matrix">
                                    Carrinho
                                </Link>
                            )}

                            {usuario.tipo === 'admin' && (
                                <Link to="/cadastrar-roupa" className="nav-link-matrix">
                                    Cadastrar roupa
                                </Link>
                            )}

                            <button
                                onClick={sair}
                                className="btn-sair-matrix"
                            >
                                Sair
                            </button>
                        </>
                    )}
                </nav>

            </div>
        </header>
    );
}

export default Header;