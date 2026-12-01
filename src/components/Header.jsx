
import { Link, useNavigate } from 'react-router-dom';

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
        <header>
            <h1>Matrix Tech</h1>

            <nav>
                <Link to="/">Início</Link>
                <Link to="/roupas">Roupas</Link>

                {!token || !usuario ? (
                    <>
                        <Link to="/login">Entrar</Link>
                        <Link to="/cadastro">Cadastrar-se</Link>
                        <Link to="/login-gestao">Área administrativa</Link>
                    </>
                ) : (
                    <>
                        {usuario.tipo === 'cliente' && (
                            <Link to="/carrinho">Carrinho</Link>
                        )}

                        {usuario.tipo === 'admin' && (
                            <Link to="/cadastrar-roupa">
                                Cadastrar roupa
                            </Link>
                        )}

                        <button onClick={sair}>
                            Sair
                        </button>
                    </>
                )}
            </nav>
        </header>
    );
}

export default Header;
