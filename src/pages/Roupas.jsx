
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Roupas.css';

function Roupas() {
    const navigate = useNavigate();

    const [roupas, setRoupas] = useState([]);
    const [mensagem, setMensagem] = useState('');
    const [carregando, setCarregando] = useState(true);

    const usuarioSalvo = sessionStorage.getItem('usuario');
    const usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) : null;

    const ehAdmin = usuario?.tipo === 'admin';
    const ehCliente = usuario?.tipo === 'cliente';

    async function buscarRoupas() {
        try {
            setCarregando(true);
            setMensagem('');

            const dados = await api('/roupas');
            setRoupas(dados);

        } catch (erro) {
            console.error('Erro ao buscar roupas:', erro);
            setMensagem('Não foi possível carregar as roupas.');
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        buscarRoupas();
    }, []);

    async function excluirRoupa(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir esta roupa?'
        );

        if (!confirmar) return;

        try {
            await api(`/roupas/${id}`, {
                method: 'DELETE'
            });

            alert('Roupa excluída com sucesso!');
            buscarRoupas();

        } catch (erro) {
            console.error(erro);
            alert(erro.message || 'Não foi possível excluir a roupa.');
        }
    }

    async function adicionarAoCarrinho(roupaId) {
        try {
            await api('/carrinho/adicionar', {
                method: 'POST',
                body: JSON.stringify({
                    roupaId
                })
            });

            alert('Roupa adicionada ao carrinho!');

        } catch (erro) {
            console.error(erro);
            alert(erro.message || 'Não foi possível adicionar a roupa ao carrinho.');
        }
    }

    return (
        <main className="pagina-roupas">
            <h2>Nossas roupas</h2>

            {carregando && <p>Carregando roupas...</p>}

            {mensagem && <p>{mensagem}</p>}

            {!carregando && roupas.length === 0 && (
                <p>Nenhuma roupa cadastrada.</p>
            )}

            {roupas.map(roupa => (
                <div key={roupa.id} className="card-roupa">
                    {roupa.imagem && (
                        <img
                            src={roupa.imagem}
                            alt={roupa.peca}
                            width="150"
                        />
                    )}
                    <h3>{roupa.peca}</h3>

                    <p>Tecido: {roupa.tecido}</p>
                    <p>Tamanho: {roupa.tamanho}</p>
                    <p>Cor: {roupa.cor}</p>

                    <p className="preco-roupa">
                        Preço: R$ {Number(roupa.valor).toFixed(2)}
                    </p>

                    <p className={`estoque-roupa ${roupa.estoque > 0 ? 'disponivel' : 'indisponivel'}`}>
                        Estoque disponível: {roupa.estoque}
                    </p>

                    {ehAdmin && (
                        <>
                            <button
                                onClick={() => navigate(`/editar-roupa/${roupa.id}`)}
                            >
                                Editar
                            </button>

                            <button
                                onClick={() => excluirRoupa(roupa.id)}
                            >
                                Excluir
                            </button>
                        </>
                    )}

                    {ehCliente && (
                        <button
                            onClick={() => adicionarAoCarrinho(roupa.id)}
                            disabled={roupa.estoque <= 0}
                        >
                            {roupa.estoque > 0
                                ? 'Adicionar ao carrinho'
                                : 'Sem estoque'}
                        </button>
                    )}
                </div>
            ))}
        </main>
    );
}

export default Roupas;
