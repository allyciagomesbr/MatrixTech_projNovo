
const API_URL = 'http://localhost:3000';

async function api(recurso, opcoes = {}) {
    const token = sessionStorage.getItem('token');

    const resposta = await fetch(`${API_URL}${recurso}`, {
        ...opcoes,
        headers: {
            'Content-Type': 'application/json',
            ...opcoes.headers,
            ...(token && {
                Authorization: `Bearer ${token}`
            })
        }
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(dados.mensagem || 'Erro ao realizar a requisição.');
    }

    return dados;
}

export default api;
