import { Sequelize } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';
import Database from 'better-sqlite3';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Sequelize expects dialectModule.Database to be the constructor
// better-sqlite3 is the constructor itself
const dialectModule = {
    Database: function (storage, options) {
        // better-sqlite3 expects (filename, options)
        // Sequelize passes (storage, dialectOptions)
        return new Database(storage, options || {});
    }
};

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '..', 'database.sqlite'),
    dialectModule,
    dialectOptions: {}, // Ensure an object is passed as second arg
    logging: false,
});

export default sequelize;
