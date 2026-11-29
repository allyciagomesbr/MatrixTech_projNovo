const sequelize = require('./config/bd');
require('./model/relacionamentos');
require('./model/gestao.model');

async function sincronizar() {
    try {
        await sequelize.models.Perfil.sync({ alter: true });
        console.log('Tabelas criadas com sucesso!');
    } catch (erro) {
        console.error('Erro:', erro.message);
    } finally {
        await sequelize.close();
    }
}

sincronizar();