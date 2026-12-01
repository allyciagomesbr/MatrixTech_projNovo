
import { useState } from 'react';
import api from '../services/api';

function CadastrarRoupa() {
    const [peca, setPeca] = useState('');
    const [tecido, setTecido] = useState('');
    const [tamanho, setTamanho] = useState('');
    const [cor, setCor] = useState('');
    const [valor, setValor] = useState('');
    const [estoque, setEstoque] = useState('');
    const [descricao, setDescricao] = useState('');
    const [imagem, setImagem] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function cadastrarRoupa(e) {
        e.preventDefault();

        const novaRoupa = {
            peca,
            tecido,
            tamanho,
            cor,
            valor: Number(valor),
            estoque: Number(estoque),
            descricao,
            imagem
        };

        try {
            setCarregando(true);

            await api('/roupas/cadastrar', {
                method: 'POST',
                body: JSON.stringify(novaRoupa)
            });

            alert('Roupa cadastrada com sucesso!');

            setPeca('');
            setTecido('');
            setTamanho('');
            setCor('');
            setValor('');
            setEstoque('');
            setDescricao('');
            setImagem('');

        } catch (erro) {
            console.error(erro);
            alert(erro.message || 'Não foi possível cadastrar a roupa.');
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main>
            <h2>Cadastrar nova roupa</h2>

            <form onSubmit={cadastrarRoupa}>
                <label>Nome da peça:</label>
                <input
                    type="text"
                    value={peca}
                    onChange={(e) => setPeca(e.target.value)}
                    required
                />

                <label>Tecido:</label>
                <input
                    type="text"
                    value={tecido}
                    onChange={(e) => setTecido(e.target.value)}
                    required
                />

                <label>Tamanho:</label>
                <select
                    value={tamanho}
                    onChange={(e) => setTamanho(e.target.value)}
                    required
                >
                    <option value="">Selecione</option>
                    <option value="P">P</option>
                    <option value="M">M</option>
                    <option value="G">G</option>
                    <option value="GG">GG</option>
                    <option value="Único">Único</option>
                </select>

                <label>Cor:</label>
                <input
                    type="text"
                    value={cor}
                    onChange={(e) => setCor(e.target.value)}
                    required
                />

                <label>Valor:</label>
                <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                    required
                />

                <label>Quantidade em estoque:</label>
                <input
                    type="number"
                    min="0"
                    step="1"
                    value={estoque}
                    onChange={(e) => setEstoque(e.target.value)}
                    required
                />

                <label>Descrição:</label>
                <textarea
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                />

                <label>Imagem (URL):</label>
                <input
                    type="text"
                    value={imagem}
                    onChange={(e) => setImagem(e.target.value)}
                />

                <button type="submit" disabled={carregando}>
                    {carregando ? 'Cadastrando...' : 'Cadastrar roupa'}
                </button>
            </form>
        </main>
    );
}

export default CadastrarRoupa;
