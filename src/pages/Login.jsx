
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function realizarLogin(event) {
        event.preventDefault();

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
            setMensagem(erro.message);
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div>
            <h1>Login do Cliente</h1>

            <form onSubmit={realizarLogin}>
                <div>
                    <label htmlFor="email">E-mail:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Digite seu e-mail"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="senha">Senha:</label>
                    <input
                        type="password"
                        id="senha"
                        value={senha}
                        onChange={(event) => setSenha(event.target.value)}
                        placeholder="Digite sua senha"
                        required
                    />
                </div>

                <button type="submit" disabled={carregando}>
                    {carregando ? 'Entrando...' : 'Entrar'}
                </button>
            </form>

            {mensagem && <p>{mensagem}</p>}
        </div>
    );
}

export default Login;
