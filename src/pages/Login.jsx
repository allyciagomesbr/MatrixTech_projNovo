import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import './LoginGestao.css';

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function realizarLogin(event) {
        event.preventDefault();

        if (carregando) return;

        setMensagem('');
        setCarregando(true);

        try {
            const dados = await api('/usuario/login', {
                method: 'POST',
                body: JSON.stringify({ email, senha })
            });

            sessionStorage.setItem('token', dados.token);
            sessionStorage.setItem('usuario', JSON.stringify(dados.usuario));

            navigate('/');
        } catch (erro) {
            setMensagem(erro.message || 'Não foi possível realizar o login.');
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main className="container-fluid min-vh-100 d-flex align-items-center justify-content-center py-5 login-gestao-page">

            <section className="card shadow border-0 rounded-4 w-100 login-gestao-card p-4 p-md-5">

                <div className="text-center mb-4">
                    <span className="login-gestao-tag">
                        ÁREA DO CLIENTE
                    </span>

                    <h1 className="fw-bold mt-3 mb-2">
                        Bem-vindo de volta!
                    </h1>

                    <p className="text-secondary">
                        Entre na sua conta Linda Fashionn.
                    </p>
                </div>

                <form onSubmit={realizarLogin}>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label fw-semibold">
                            E-mail
                        </label>

                        <input
                            id="email"
                            type="email"
                            className="form-control form-control-lg"
                            placeholder="Digite seu e-mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="senha" className="form-label fw-semibold">
                            Senha
                        </label>

                        <input
                            id="senha"
                            type="password"
                            className="form-control form-control-lg"
                            placeholder="Digite sua senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                    </div>

                    {mensagem && (
                        <div className="alert alert-danger" role="alert">
                            {mensagem}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-login-gestao btn-lg w-100"
                        disabled={carregando}
                    >
                        {carregando ? 'Entrando...' : 'Entrar'}
                    </button>

                </form>

                <p className="text-center mt-4 mb-0 text-secondary">
                    Ainda não possui uma conta?
                    {' '}
                    <Link
                        to="/cadastro"
                        className="fw-bold text-decoration-none"
                        style={{ color: '#C45F8D' }}
                    >
                        Cadastre-se
                    </Link>
                </p>

            </section>

        </main>
    );
}

export default Login;