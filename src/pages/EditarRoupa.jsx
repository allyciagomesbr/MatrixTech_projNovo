
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

function EditarRoupa() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [peca, setPeca] = useState('');
    const [tecido, setTecido] = useState('');
    const [tamanho, setTamanho] = useState('');
    const [cor, setCor] = useState('');
    const [valor, setValor] = useState('');
    const [estoque, setEstoque] = useState('');
    const [descricao, setDescricao] = useState('');
    const [imagem, setImagem] = useState('');

    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    useEffect(() => {
        async function buscarRoupa() {
            try {
                setCarregando(true);

                const roupa = await api(`/roupas/${id}/editar`);

                setPeca(roupa.peca || '');
                setTecido(roupa.tecido || '');
                setTamanho(roupa.tamanho || '');
                setCor(roupa.cor || '');
                setValor(roupa.valor ?? '');
                setEstoque(roupa.estoque ?? 0);
                setDescricao(roupa.descricao || '');
                setImagem(roupa.imagem || '');

            } catch (erro) {
                console.error('Erro ao buscar roupa:', erro);
                alert(erro.message || 'Não foi possível carregar a roupa.');
                navigate('/roupas');
            } finally {
                setCarregando(false);
            }
        }

        buscarRoupa();
    }, [id, navigate]);

    async function salvarEdicao(e) {
        e.preventDefault();

        const roupaAtualizada = {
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
            setSalvando(true);

            await api(`/roupas/${id}`, {
                method: 'PUT',
                body: JSON.stringify(roupaAtualizada)
            });

            alert('Roupa atualizada com sucesso!');
            navigate('/roupas');

        } catch (erro) {
            console.error(erro);
            alert(erro.message || 'Não foi possível atualizar a roupa.');
        } finally {
            setSalvando(false);
        }
    }

    if (carregando) {
        return <p>Carregando informações da roupa...</p>;
    }

    return (
        <main>
            <h2>Editar roupa</h2>

            <form onSubmit={salvarEdicao}>
                <label>Nome da peça:</label>
                <input
                    value={peca}
                    onChange={e => setPeca(e.target.value)}
                    required
                />

                <label>Tecido:</label>
                <input
                    value={tecido}
                    onChange={e => setTecido(e.target.value)}
                    required
                />

                <label>Tamanho:</label>
                <input
                    value={tamanho}
                    onChange={e => setTamanho(e.target.value)}
                    required
                />

                <label>Cor:</label>
                <input
                    value={cor}
                    onChange={e => setCor(e.target.value)}
                    required
                />

                <label>Valor:</label>
                <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={valor}
                    onChange={e => setValor(e.target.value)}
                    required
                />

                <label>Estoque:</label>
                <input
                    type="number"
                    min="0"
                    step="1"
                    value={estoque}
                    onChange={e => setEstoque(e.target.value)}
                    required
                />

                <label>Descrição:</label>
                <textarea
                    value={descricao}
                    onChange={e => setDescricao(e.target.value)}
                />

                <label>Imagem (URL):</label>
                <input
                    type="url"
                    value={imagem}
                    onChange={e => setImagem(e.target.value)}
                />

                <button type="submit" disabled={salvando}>
                    {salvando ? 'Salvando...' : 'Salvar alterações'}
                </button>
            </form>
        </main>
    );
}

export default EditarRoupa;
