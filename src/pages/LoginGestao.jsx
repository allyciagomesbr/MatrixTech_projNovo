
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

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
        <main>
            <h1>Login Administrativo</h1>

            <form onSubmit={fazerLogin}>
                <div>
                    <label htmlFor="credencial">
                        Número da credencial:
                    </label>

                    <input
                        id="credencial"
                        type="text"
                        value={credencial}
                        onChange={(e) => setCredencial(e.target.value)}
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
                        required
                    />
                </div>

                <button type="submit" disabled={carregando}>
                    {carregando ? 'Entrando...' : 'Entrar'}
                </button>
            </form>

            {mensagem && <p>{mensagem}</p>}
        </main>
    );
}

export default LoginGestao;
