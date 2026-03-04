import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('admin', 'client'), defaultValue: 'client' },
    phone: { type: DataTypes.STRING, defaultValue: '' },
    avatar: { type: DataTypes.STRING, defaultValue: '' },
}, { timestamps: true });

export default User;
