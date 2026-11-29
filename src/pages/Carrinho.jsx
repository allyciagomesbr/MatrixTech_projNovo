
import { useEffect, useState } from 'react';

function Carrinho() {
    const [itens, setItens] = useState([]);
    const [subtotal, setSubtotal] = useState(0);

    async function buscarCarrinho() {
        try {
            const resposta = await fetch('http://localhost:3000/carrinho');
            const dados = await resposta.json();

            setItens(dados.carrinhoRoupas);
            setSubtotal(dados.subtotal);
        } catch (erro) {
            console.error('Erro ao buscar carrinho:', erro);
        }
    }

    useEffect(() => {
        buscarCarrinho();
    }, []);


async function removerDoCarrinho(id) {
    try {
        const resposta = await fetch(`http://localhost:3000/carrinho/${id}`, {
            method: 'DELETE'
        });

        if (!resposta.ok) {
            throw new Error('Erro ao remover item');
        }

        alert('Carrinho atualizado!');
        buscarCarrinho();

    } catch (erro) {
        console.error(erro);
        alert('Não foi possível remover o item.');
    }
}


async function aumentarQuantidade(roupaId) {
    try {
        const resposta = await fetch('http://localhost:3000/carrinho/adicionar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ roupaId })
        });

        if (!resposta.ok) {
            throw new Error('Erro ao aumentar quantidade');
        }

        buscarCarrinho();

    } catch (erro) {
        console.error(erro);
        alert('Não foi possível aumentar a quantidade.');
    }
}



    return (
        <main>
            <h2>Meu carrinho</h2>

            {itens.length === 0 ? (
                <p>Seu carrinho está vazio.</p>
            ) : (
                itens.map(item => (
                    <div key={item.id}>
                        <h3>{item.Roupas?.peca || item.roupa?.peca}</h3>
                        <p>Quantidade: {item.quantidade}</p>

                        <button onClick={() => aumentarQuantidade(item.roupaId)}>
                            + Aumentar
                        </button>

                        <button onClick={() => removerDoCarrinho(item.id)}>
                            Remover uma unidade
                        </button>
                        <p>
                            Preço: R$ {
                                item.Roupas?.valor || item.roupa?.valor
                            }
                        </p>
                    </div>
                ))
            )}

            <h3>Subtotal: R$ {Number(subtotal).toFixed(2)}</h3>
        </main>
    );
}

export default Carrinho;
