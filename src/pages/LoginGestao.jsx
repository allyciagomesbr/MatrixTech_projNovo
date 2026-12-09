
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './LoginGestao.css';

function LoginGestao() {
    const navigate = useNavigate();

    const [credencial, setCredencial] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function fazerLogin(event) {
        event.preventDefault();

        if (carregando) return;

        setMensagem('');
        setCarregando(true);

        try {
            const dados = await api('/gestao/login', {
                method: 'POST',
                body: JSON.stringify({
                    credencial,
                    senha
                })
            });

            if (!dados.token || !dados.administrador) {
                throw new Error('Resposta inválida do servidor.');
            }

            sessionStorage.setItem('token', dados.token);

            sessionStorage.setItem(
                'usuario',
                JSON.stringify({
                    ...dados.administrador,
                    tipo: 'admin'
                })
            );

            navigate('/');

        } catch (erro) {
            console.error('Erro no login administrativo:', erro);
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
                        ÁREA RESTRITA
                    </span>

                    <h1 className="fw-bold mt-3 mb-2">
                        Login Administrativo
                    </h1>

                    <p className="text-secondary">
                        Acesse sua conta para gerenciar a plataforma.
                    </p>
                </div>

                <form onSubmit={fazerLogin}>

                    <div className="mb-3">
                        <label htmlFor="credencial" className="form-label fw-semibold">
                            Número da credencial
                        </label>

                        <input
                            id="credencial"
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="Digite sua credencial"
                            value={credencial}
                            onChange={(e) => setCredencial(e.target.value)}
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

            </section>

        </main>
    );
}

export default LoginGestao;
