import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Inquiry = sequelize.define('Inquiry', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: true },
    vehicleId: { type: DataTypes.INTEGER, allowNull: true },
    type: { type: DataTypes.ENUM('purchase', 'financing', 'contact'), defaultValue: 'contact' },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, defaultValue: '' },
    message: { type: DataTypes.TEXT, allowNull: false },
    status: { type: DataTypes.ENUM('pending', 'reviewed', 'closed'), defaultValue: 'pending' },
}, { timestamps: true });

export default Inquiry;
