
const express = require('express');
const exphbs = require('express-handlebars');
const sequelize = require('./config/bd');
const categoriaRoutes = require('./routes/categoria.routes');
const perfilRoutes = require('./routes/perfil.routes');

require('./model/relacionamentos');

// Importação das rotas
const usuarioRoutes = require('./routes/usuario.routes');
const gestaoRoutes = require('./routes/gestao.routes');
const roupaRoutes = require('./routes/roupa.routes');
const carrinhoRoutes = require('./routes/carrinho.routes');
const pedidoRoutes = require('./routes/pedido.routes');
const itemPedidoRoutes = require('./routes/itemPedido.routes');
const cors = require('cors');

const app = express();

app.use(cors());

// Configuração do Handlebars
app.engine(
    'handlebars',
    exphbs.engine({ defaultLayout: false })
);

app.set('view engine', 'handlebars');

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Conexão das rotas
app.use(usuarioRoutes);
app.use(gestaoRoutes);
app.use(roupaRoutes);
app.use(carrinhoRoutes);
app.use(pedidoRoutes);
app.use(itemPedidoRoutes);
app.use('/categorias', categoriaRoutes);
app.use('/perfis', perfilRoutes);

console.log('Rotas carregadas!');

// Páginas que ainda utilizam Handlebars
app.get('/cadastrousuario', (req, res) => {
    res.render('cadastroUsuario');
});

app.get('/roupas/cadastrar', (req, res) => {
    res.render('cadastrarRoupas');
});

app.get('/', (req, res) => {
    res.render('home');
});


// Conexão com o banco de dados
async function conectarBD() {
    try {
        await sequelize.sync();

        console.log('Conexão com o banco de dados estabelecida com sucesso!');

        // Inicialização do servidor
        app.listen(3000, () => {
            console.log('Servidor em execução');
        });

    } catch (erro) {
        console.error('Erro ao conectar:', erro);
    }
}

conectarBD();
