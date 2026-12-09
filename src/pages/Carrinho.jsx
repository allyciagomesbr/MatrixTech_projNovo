
import { useEffect, useState } from 'react';
import api from '../services/api';
import './Carrinho.css';

function Carrinho() {
    const [itens, setItens] = useState([]);
    const [subtotal, setSubtotal] = useState(0);
    const [carregando, setCarregando] = useState(true);
    const [mensagem, setMensagem] = useState('');

    // BUSCAR CARRINHO
    async function buscarCarrinho() {
        try {
            setCarregando(true);

            const dados = await api('/carrinho');

            setItens(dados.carrinhoRoupas || []);
            setSubtotal(dados.subtotal || 0);
            setMensagem('');

        } catch (erro) {
            console.error('Erro ao buscar carrinho:', erro);
            setMensagem(erro.message || 'Não foi possível carregar o carrinho.');
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        buscarCarrinho();
    }, []);

    // REMOVER UMA UNIDADE
    async function removerDoCarrinho(id) {
        try {
            await api(`/carrinho/${id}`, {
                method: 'DELETE'
            });

            await buscarCarrinho();

        } catch (erro) {
            console.error(erro);
            alert(erro.message || 'Não foi possível remover o item.');
        }
    }

    // AUMENTAR QUANTIDADE
    async function aumentarQuantidade(roupaId) {
        try {
            await api('/carrinho/adicionar', {
                method: 'POST',
                body: JSON.stringify({ roupaId })
            });

            await buscarCarrinho();

        } catch (erro) {
            console.error(erro);
            alert(erro.message || 'Não foi possível aumentar a quantidade.');
        }
    }

    // FINALIZAR COMPRA
    async function finalizarCompra() {
        const confirmar = window.confirm(
            'Deseja realmente finalizar sua compra?'
        );

        if (!confirmar) {
            return;
        }

        try {
            const resposta = await api('/carrinho/finalizar', {
                method: 'POST'
            });

            alert(resposta.mensagem || 'Compra finalizada com sucesso!');

            await buscarCarrinho();

        } catch (erro) {
            console.error('Erro ao finalizar compra:', erro);

            alert(
                erro.message || 'Não foi possível finalizar a compra.'
            );
        }
    }

        return (
        <main className="carrinho-page">
            <h2>Meu carrinho</h2>

            {carregando && <p>Carregando carrinho...</p>}

            {mensagem && <p className="carrinho-mensagem">{mensagem}</p>}

            {!carregando && !mensagem && itens.length === 0 && (
                <p className="carrinho-vazio">
                    Seu carrinho está vazio.
                </p>
            )}

            {!carregando && itens.map(item => (
                <div key={item.id} className="carrinho-card">

                    {item.imagem && (
                        <img
                            src={item.imagem}
                            alt={item.peca}
                            className="carrinho-imagem"
                        />
                    )}

                    <div className="carrinho-informacoes">

                        <h3>{item.peca}</h3>

                        <p>Tecido: {item.tecido}</p>

                        <p>Quantidade: {item.quantidade}</p>

                        <p>
                            Preço unitário: R$ {Number(item.valor).toFixed(2)}
                        </p>

                        <p className="carrinho-total">
                            Total: R$ {Number(item.total).toFixed(2)}
                        </p>

                        <div className="carrinho-acoes">

                            <button
                                type="button"
                                className="carrinho-aumentar"
                                onClick={() => aumentarQuantidade(item.roupaId)}
                            >
                                + Aumentar
                            </button>

                            <button
                                type="button"
                                className="carrinho-remover"
                                onClick={() => removerDoCarrinho(item.id)}
                            >
                                Remover uma unidade
                            </button>

                        </div>

                    </div>
                </div>
            ))}

            {!carregando && itens.length > 0 && (
                <section className="carrinho-resumo">

                    <h3>Resumo da compra</h3>

                    <p className="carrinho-subtotal">
                        Subtotal: R$ {Number(subtotal).toFixed(2)}
                    </p>

                    <button
                        type="button"
                        className="carrinho-finalizar"
                        onClick={finalizarCompra}
                    >
                        Finalizar compra
                    </button>

                </section>
            )}
        </main>
    );
}

export default Carrinho;
