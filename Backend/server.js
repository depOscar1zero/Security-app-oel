require('dotenv').config();
const app = require('./src/app')
const sequelize = require('./src/config/database');
const User = require('./src/models/userModel');
const Product = require('./src/models/productModel');
const Post = require('./src/models/postModel');
const Comment = require('./src/models/commentModel');

const PORT = process.env.PORT || 3000;

// Definir relaciones
User.hasMany(Post, { foreignKey: 'authorId' });
Post.belongsTo(User, { foreignKey: 'authorId' });

User.hasMany(Comment, { foreignKey: 'userId' });
Comment.belongsTo(User, { foreignKey: 'userId' });
Post.hasMany(Comment, { foreignKey: 'postId' });
Comment.belongsTo(Post, { foreignKey: 'postId' });

// SINCRONIZAR DB Y ARRANCAR SERVIDOR
// force: evita que se borren los datos cada vez que se reinicia
sequelize.sync({ alter: true }).then(() => {
    console.log('[DB] Sincronización exitosa');
    app.listen(PORT, () => {
        console.log(`[Security APP]Servidor corriendo en el puerto ${PORT}`);
    });
}).catch((error) => {
    console.error('[DB] Error al sincronizar:', error);
});