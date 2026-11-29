
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditarRoupa() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [peca, setPeca] = useState('');
    const [tecido, setTecido] = useState('');
    const [tamanho, setTamanho] = useState('');
    const [cor, setCor] = useState('');
    const [valor, setValor] = useState('');
    const [quantidade, setQuantidade] = useState('');
    const [descricao, setDescricao] = useState('');
    const [imagem, setImagem] = useState('');

    useEffect(() => {
        fetch(`http://localhost:3000/roupas/${id}/editar`)
            .then(resposta => resposta.json())
            .then(roupa => {
                setPeca(roupa.peca);
                setTecido(roupa.tecido || '');
                setTamanho(roupa.tamanho || '');
                setCor(roupa.cor || '');
                setValor(roupa.valor);
                setQuantidade(roupa.quantidade);
                setDescricao(roupa.descricao || '');
                setImagem(roupa.imagem || '');
            })
            .catch(erro => console.error('Erro ao buscar roupa:', erro));
    }, [id]);

    async function salvarEdicao(e) {
        e.preventDefault();

        const roupaAtualizada = {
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
            const resposta = await fetch(`http://localhost:3000/roupas/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(roupaAtualizada)
            });

            if (!resposta.ok) {
                throw new Error('Erro ao atualizar roupa');
            }

            alert('Roupa atualizada com sucesso!');
            navigate('/roupas');

        } catch (erro) {
            console.error(erro);
            alert('Não foi possível atualizar a roupa.');
        }
    }

    return (
        <main>
            <h2>Editar roupa</h2>

            <form onSubmit={salvarEdicao}>
                <input value={peca} onChange={e => setPeca(e.target.value)} placeholder="Peça" required />
                <input value={tecido} onChange={e => setTecido(e.target.value)} placeholder="Tecido" />
                <input value={tamanho} onChange={e => setTamanho(e.target.value)} placeholder="Tamanho" />
                <input value={cor} onChange={e => setCor(e.target.value)} placeholder="Cor" />
                <input type="number" step="0.01" value={valor} onChange={e => setValor(e.target.value)} placeholder="Valor" required />
                <input type="number" value={quantidade} onChange={e => setQuantidade(e.target.value)} placeholder="Quantidade" />
                <textarea value={descricao} onChange={e => setDescricao(e.target.value)} placeholder="Descrição" />
                <input value={imagem} onChange={e => setImagem(e.target.value)} placeholder="Imagem (URL)" />

                <button type="submit">Salvar alterações</button>
            </form>
        </main>
    );
}

export default EditarRoupa;
