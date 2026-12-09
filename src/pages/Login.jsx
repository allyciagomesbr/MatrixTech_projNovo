
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import './Login.css';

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
        <main className="container-fluid min-vh-100 d-flex align-items-center justify-content-center py-5 login-page">

            <section className="card shadow border-0 rounded-4 w-100 login-card p-4 p-md-5">

                <div className="text-center mb-4 login-heading">
                    <h1 className="fw-bold">Bem-vindo de volta!</h1>

                    <p className="text-secondary">
                        Entre na sua conta Matrix Tech.
                    </p>
                </div>

                <form onSubmit={realizarLogin}>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label fw-semibold">
                            E-mail
                        </label>

                        <input
                            type="email"
                            id="email"
                            className="form-control form-control-lg"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="Digite seu e-mail"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="senha" className="form-label fw-semibold">
                            Senha
                        </label>

                        <input
                            type="password"
                            id="senha"
                            className="form-control form-control-lg"
                            value={senha}
                            onChange={(event) => setSenha(event.target.value)}
                            placeholder="Digite sua senha"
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
                        className="btn btn-login btn-lg w-100"
                        disabled={carregando}
                    >
                        {carregando ? 'Entrando...' : 'Entrar'}
                    </button>

                </form>

                <p className="text-center mt-4 mb-0 login-register">
                    Ainda não possui uma conta?
                    {' '}
                    <Link to="/cadastro" className="login-link">
                        Cadastre-se
                    </Link>
                </p>

            </section>

        </main>
    );
}

export default Login;
