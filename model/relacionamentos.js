
const Usuario = require('./usuario.model');
const Perfil = require('./perfil.model');
const Categoria = require('./categoria.model');
const Roupa = require('./roupa.model');
const Pedido = require('./pedido.model');
const ItemPedido = require('./itemPedido.model');
const Carrinho = require('./carrinho.model');


Usuario.hasOne(Perfil, {
    foreignKey: 'usuarioId',
    as: 'perfil'
});



// RELACIONAMENTO 1:N ENTRE USUÁRIO E PEDIDO
Usuario.hasMany(Pedido, {
    foreignKey: 'usuarioId',
    as: 'pedidos'
});

Usuario.hasMany(Carrinho, { 
    foreignKey: 'usuarioId',
     as: 'carrinhos'
});

Carrinho.belongsTo(Usuario, {
     foreignKey: 'usuarioId',
      as: 'usuario'
});

Pedido.belongsTo(Usuario, {
    foreignKey: 'usuarioId',
    as: 'usuario'
});

Perfil.belongsTo(Usuario, {
    foreignKey: 'usuarioId',
    as: 'usuario'
});

// RELACIONAMENTO 1:N
Categoria.hasMany(Roupa, {
    foreignKey: 'categoriaId',
    as: 'roupas'
});

Roupa.belongsTo(Categoria, {
    foreignKey: 'categoriaId',
    as: 'categoria'
});

// RELACIONAMENTO N:N
Pedido.belongsToMany(Roupa, {
    through: ItemPedido,
    foreignKey: 'pedidoId',
    otherKey: 'roupaId',
    as: 'roupas'
});

Roupa.belongsToMany(Pedido, {
    through: ItemPedido,
    foreignKey: 'roupaId',
    otherKey: 'pedidoId',
    as: 'pedidos'
});

// RELACIONAMENTOS COM A TABELA INTERMEDIÁRIA
Pedido.hasMany(ItemPedido, {
    foreignKey: 'pedidoId',
    as: 'itens'
});

ItemPedido.belongsTo(Pedido, {
    foreignKey: 'pedidoId',
    as: 'pedido'
});

Roupa.hasMany(ItemPedido, {
    foreignKey: 'roupaId',
    as: 'itensPedido'
});

ItemPedido.belongsTo(Roupa, {
    foreignKey: 'roupaId',
    as: 'roupa'
});

// RELACIONAMENTO DO CARRINHO COM ROUPA
Roupa.hasMany(Carrinho, {
    foreignKey: 'roupaId',
    as: 'itensCarrinho'
});

Carrinho.belongsTo(Roupa, {
    foreignKey: 'roupaId',
    as: 'roupa'
});

module.exports = {
    Usuario,
    Perfil,
    Categoria,
    Roupa,
    Pedido,
    ItemPedido,
    Carrinho
};
