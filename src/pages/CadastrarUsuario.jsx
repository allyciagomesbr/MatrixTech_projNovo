
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import './CadastrarUsuario.css';

function CadastrarUsuario() {
    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function cadastrar(event) {
        event.preventDefault();

        if (carregando) return;

        setMensagem('');

        if (senha.length < 8) {
            setMensagem('A senha deve possuir pelo menos 8 caracteres.');
            return;
        }

        setCarregando(true);

        try {
            await api('/cadastrousuario', {
                method: 'POST',
                body: JSON.stringify({
                    nome,
                    email,
                    senha
                })
            });

            setMensagem('Cadastro realizado com sucesso!');
            navigate('/login');

        } catch (erro) {
            console.error('Erro no cadastro:', erro);
            setMensagem(erro.message || 'Não foi possível realizar o cadastro.');
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main className="cadastro-page">

            <section className="cadastro-card">

                <div className="cadastro-heading">
                    <h1>Crie sua conta!</h1>
                    <p>Faça parte da nossa história!</p>
                </div>

                <form onSubmit={cadastrar} className="cadastro-form">

                    <div className="cadastro-field">
                        <label htmlFor="nome">Nome completo</label>
                        <input
                            id="nome"
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Digite seu nome completo"
                            required
                        />
                    </div>

                    <div className="cadastro-field">
                        <label htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Digite seu e-mail"
                            required
                        />
                    </div>

                    <div className="cadastro-field">
                        <label htmlFor="senha">Senha</label>
                        <input
                            id="senha"
                            type="password"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            placeholder="Crie uma senha"
                            minLength={8}
                            required
                        />
                        <small>Mínimo de 8 caracteres.</small>
                    </div>

                    {mensagem && (
                        <p className="cadastro-mensagem" role="status">
                            {mensagem}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="cadastro-button"
                        disabled={carregando}
                    >
                        {carregando ? 'Cadastrando...' : 'Criar minha conta'}
                    </button>

                </form>

                <p className="cadastro-login">
                    Já possui uma conta?
                    {' '}
                    <Link to="/login">Entrar</Link>
                </p>

            </section>

        </main>
    );
}

export default CadastrarUsuario;
