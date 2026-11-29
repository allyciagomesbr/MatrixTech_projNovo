
import { useState } from 'react';

function CadastrarRoupa() {
    const [peca, setPeca] = useState('');
    const [tecido, setTecido] = useState('');
    const [tamanho, setTamanho] = useState('');
    const [cor, setCor] = useState('');
    const [valor, setValor] = useState('');
    const [quantidade, setQuantidade] = useState('');
    const [descricao, setDescricao] = useState('');
    const [imagem, setImagem] = useState('');

    async function cadastrarRoupa(e) {
        e.preventDefault();

        alert('A função de cadastro foi chamada!');

        const novaRoupa = {
            peca,
            tecido,
            tamanho,
            cor,
            valor: Number(valor),
            quantidade: Number(quantidade),
            descricao,
            imagem
        };

        try {
            const resposta = await fetch('http://localhost:3000/roupas/cadastrar', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(novaRoupa)
            });

            if (!resposta.ok) {
                throw new Error('Erro ao cadastrar roupa');
            }

            alert('Roupa cadastrada com sucesso!');

            setPeca('');
            setTecido('');
            setTamanho('');
            setCor('');
            setValor('');
            setQuantidade('');
            setDescricao('');
            setImagem('');

        } catch (erro) {
            console.error(erro);
            alert('Não foi possível cadastrar a roupa.');
        }
    }

    return (
        <main>
            <h2>Cadastrar nova roupa</h2>

            <form onSubmit={cadastrarRoupa}>
                <label>Nome da peça:</label>
                <input type="text" value={peca} onChange={(e) => setPeca(e.target.value)} />

                <label>Tecido:</label>
                <input type="text" value={tecido} onChange={(e) => setTecido(e.target.value)} />

                <label>Tamanho:</label>
                <select value={tamanho} onChange={(e) => setTamanho(e.target.value)}>
                    <option value="">Selecione</option>
                    <option value="P">P</option>
                    <option value="M">M</option>
                    <option value="G">G</option>
                    <option value="GG">GG</option>
                    <option value="Único">Único</option>
                </select>

                <label>Cor:</label>
                <input type="text" value={cor} onChange={(e) => setCor(e.target.value)} />

                <label>Valor:</label>
                <input type="number" step="0.01" value={valor} onChange={(e) => setValor(e.target.value)} />

                <label>Quantidade em estoque:</label>
                <input type="number" min="0" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} />

                <label>Descrição:</label>
                <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} />

                <label>Imagem (URL):</label>
                <input type="text" value={imagem} onChange={(e) => setImagem(e.target.value)} />

                <button type="submit">Cadastrar roupa</button>
            </form>
        </main>
    );
}

export default CadastrarRoupa;
