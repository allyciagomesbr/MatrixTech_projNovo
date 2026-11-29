
import { useEffect, useState } from 'react';

function Roupas() {
    const [roupas, setRoupas] = useState([]);

    async function buscarRoupas() {
        try {
            const resposta = await fetch('http://localhost:3000/roupas');
            const dados = await resposta.json();
            setRoupas(dados);
        } catch (erro) {
            console.error('Erro ao buscar roupas:', erro);
        }
    }

    useEffect(() => {
        buscarRoupas();
    }, []);

    async function excluirRoupa(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir esta roupa?'
        );

        if (!confirmar) {
            return;
        }

        try {
            const resposta = await fetch(`http://localhost:3000/roupas/${id}`, {
                method: 'DELETE'
            });

            if (!resposta.ok) {
                throw new Error('Erro ao excluir roupa');
            }

            alert('Roupa excluída com sucesso!');
            buscarRoupas();

        } catch (erro) {
            console.error(erro);
            alert('Não foi possível excluir a roupa.');
        }
    }


async function adicionarAoCarrinho(roupaId) {
    try {
        const resposta = await fetch('http://localhost:3000/carrinho/adicionar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                roupaId: roupaId,
                quantidade: 1
            })
        });

        if (!resposta.ok) {
            throw new Error('Erro ao adicionar ao carrinho');
        }

        alert('Roupa adicionada ao carrinho!');

    } catch (erro) {
        console.error(erro);
        alert('Não foi possível adicionar a roupa ao carrinho.');
    }
}


    return (
        <main>
            <h2>Nossas roupas</h2>

            {roupas.length === 0 ? (
                <p>Nenhuma roupa cadastrada.</p>
            ) : (
                roupas.map(roupa => (
                    <div key={roupa.id}>
                        <h3>{roupa.peca}</h3>
                        <p>Tecido: {roupa.tecido}</p>
                        <p>Tamanho: {roupa.tamanho}</p>
                        <p>Cor: {roupa.cor}</p>
                        <p>Preço: R$ {roupa.valor}</p>

                        {roupa.imagem && (
                            <img
                                src={roupa.imagem}
                                alt={roupa.peca}
                                width="150"
                            />
                        )}

                        <button onClick={() => window.location.href = `/editar-roupa/${roupa.id}`}>
                            Editar
                        </button>

                        <button onClick={() => excluirRoupa(roupa.id)}>
                            Excluir
                        </button>

                        <button onClick={() => adicionarAoCarrinho(roupa.id)}>
                            Adicionar ao carrinho
                        </button>
                    </div>
                ))
            )}
        </main>
    );
}

export default Roupas;
