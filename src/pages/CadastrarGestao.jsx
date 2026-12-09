
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CadastrarGestao.css';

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

            setMensagem(dados.mensagem || 'Administrador cadastrado com sucesso!');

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
    <main className="container-fluid min-vh-100 d-flex align-items-center justify-content-center py-5 gestao-page">

        <section className="card shadow border-0 rounded-4 w-100 gestao-card p-4 p-md-5">

            <div className="text-center mb-4 gestao-heading">
                <span>ÁREA RESTRITA</span>

                <h1 className="fw-bold mt-3">
                    Cadastro Administrativo
                </h1>

                <p className="text-secondary">
                    Preencha os dados para cadastrar um novo administrador.
                </p>
            </div>

            <form onSubmit={cadastrar}>
                <div className="row g-3">

                    <div className="col-md-6">
                        <label htmlFor="nome" className="form-label fw-semibold">
                            Nome completo
                        </label>
                        <input
                            id="nome"
                            name="nome"
                            className="form-control form-control-lg"
                            placeholder="Digite o nome"
                            value={formulario.nome}
                            onChange={atualizarCampo}
                            required
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="email" className="form-label fw-semibold">
                            E-mail
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            className="form-control form-control-lg"
                            placeholder="Digite o e-mail"
                            value={formulario.email}
                            onChange={atualizarCampo}
                            required
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="telefone" className="form-label fw-semibold">
                            Telefone
                        </label>
                        <input
                            id="telefone"
                            name="telefone"
                            type="tel"
                            className="form-control form-control-lg"
                            placeholder="Digite o telefone"
                            value={formulario.telefone}
                            onChange={atualizarCampo}
                            required
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="idade" className="form-label fw-semibold">
                            Idade
                        </label>
                        <input
                            id="idade"
                            name="idade"
                            type="number"
                            min="1"
                            className="form-control form-control-lg"
                            placeholder="Digite a idade"
                            value={formulario.idade}
                            onChange={atualizarCampo}
                            required
                        />
                    </div>

                    <div className="col-12">
                        <label htmlFor="credencial" className="form-label fw-semibold">
                            Número da credencial
                        </label>
                        <input
                            id="credencial"
                            name="credencial"
                            className="form-control form-control-lg"
                            placeholder="Digite o número da credencial"
                            value={formulario.credencial}
                            onChange={atualizarCampo}
                            required
                        />
                    </div>

                    <div className="col-12">
                        <label htmlFor="senha" className="form-label fw-semibold">
                            Senha
                        </label>
                        <input
                            id="senha"
                            name="senha"
                            type="password"
                            minLength="8"
                            className="form-control form-control-lg"
                            placeholder="Crie uma senha com pelo menos 8 caracteres"
                            value={formulario.senha}
                            onChange={atualizarCampo}
                            required
                        />
                        <small className="text-secondary">
                            Mínimo de 8 caracteres.
                        </small>
                    </div>

                    {mensagem && (
                        <div className="col-12">
                            <div className="alert alert-info mb-0" role="alert">
                                {mensagem}
                            </div>
                        </div>
                    )}

                    <div className="col-12">
                        <button
                            type="submit"
                            className="btn btn-gestao btn-lg w-100"
                            disabled={carregando}
                        >
                            {carregando ? 'Cadastrando...' : 'Cadastrar administrador'}
                        </button>
                    </div>

                </div>
            </form>

        </section>
    </main>
);

}

export default CadastrarGestao;
