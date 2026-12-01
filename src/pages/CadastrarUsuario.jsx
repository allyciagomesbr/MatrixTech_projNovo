
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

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
        <main>
            <h1>Cadastrar Cliente</h1>

            <form onSubmit={cadastrar}>
                <div>
                    <label htmlFor="nome">Nome completo:</label>
                    <input
                        id="nome"
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="email">E-mail:</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="senha">Senha:</label>
                    <input
                        id="senha"
                        type="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        minLength={8}
                        required
                    />
                </div>

                <button type="submit" disabled={carregando}>
                    {carregando ? 'Cadastrando...' : 'Cadastrar'}
                </button>
            </form>

            {mensagem && <p role="status">{mensagem}</p>}
        </main>
    );
}

export default CadastrarUsuario;
