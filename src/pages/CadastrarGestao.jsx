
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CadastrarGestao() {
    const navigate = useNavigate();

    const [formulario, setFormulario] = useState({
        nome: '',
        email: '',
        telefone: '',
        idade: '',
        credencial: '',
        senha: ''
    });

    const [mensagem, setMensagem] = useState('');
    const [carregando, setCarregando] = useState(false);

    function atualizarCampo(event) {
        const { name, value } = event.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    }

    async function cadastrar(event) {
        event.preventDefault();

        setMensagem('');
        setCarregando(true);

        try {
            const token = sessionStorage.getItem('token');

            const resposta = await fetch('http://localhost:3000/gestao/cadastro', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formulario)
            });

            const dados = await resposta.json();

            if (!resposta.ok) {
                throw new Error(dados.mensagem || 'Erro ao cadastrar administrador.');
            }

            setMensagem(dados.mensagem);

            setFormulario({
                nome: '',
                email: '',
                telefone: '',
                idade: '',
                credencial: '',
                senha: ''
            });

        } catch (erro) {
            console.error(erro);
            setMensagem(erro.message || 'Não foi possível conectar ao servidor.');
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main>
            <h2>Cadastro Administrativo</h2>

            <form onSubmit={cadastrar}>
                <input
                    name="nome"
                    placeholder="Nome"
                    value={formulario.nome}
                    onChange={atualizarCampo}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="E-mail"
                    value={formulario.email}
                    onChange={atualizarCampo}
                    required
                />

                <input
                    name="telefone"
                    placeholder="Telefone"
                    value={formulario.telefone}
                    onChange={atualizarCampo}
                    required
                />

                <input
                    name="idade"
                    type="number"
                    min="1"
                    placeholder="Idade"
                    value={formulario.idade}
                    onChange={atualizarCampo}
                    required
                />

                <input
                    name="credencial"
                    placeholder="Número da credencial"
                    value={formulario.credencial}
                    onChange={atualizarCampo}
                    required
                />

                <input
                    name="senha"
                    type="password"
                    minLength="8"
                    placeholder="Senha"
                    value={formulario.senha}
                    onChange={atualizarCampo}
                    required
                />

                <button type="submit" disabled={carregando}>
                    {carregando ? 'Cadastrando...' : 'Cadastrar administrador'}
                </button>
            </form>

            <p>{mensagem}</p>
        </main>
    );
}

export default CadastrarGestao;
