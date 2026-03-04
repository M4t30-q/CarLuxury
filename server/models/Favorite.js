import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Favorite = sequelize.define('Favorite', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    vehicleId: { type: DataTypes.INTEGER, allowNull: false },
}, {
    timestamps: true,
    indexes: [{ unique: true, fields: ['userId', 'vehicleId'] }],
});

export default Favorite;
