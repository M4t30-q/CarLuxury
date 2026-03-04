import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Vehicle = sequelize.define('Vehicle', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    brand: { type: DataTypes.STRING, allowNull: false },
    model: { type: DataTypes.STRING, allowNull: false },
    year: { type: DataTypes.INTEGER, allowNull: false },
    price: { type: DataTypes.FLOAT, allowNull: false },
    mileage: { type: DataTypes.INTEGER, defaultValue: 0 },
    transmission: { type: DataTypes.ENUM('Automática', 'Manual'), defaultValue: 'Automática' },
    fuelType: { type: DataTypes.ENUM('Gasolina', 'Diésel', 'Eléctrico', 'Híbrido'), defaultValue: 'Gasolina' },
    description: { type: DataTypes.TEXT, defaultValue: '' },
    status: { type: DataTypes.ENUM('available', 'sold'), defaultValue: 'available' },
    images: {
        type: DataTypes.TEXT,
        defaultValue: '[]',
        get() {
            const raw = this.getDataValue('images');
            try { return JSON.parse(raw); } catch { return []; }
        },
        set(val) {
            this.setDataValue('images', JSON.stringify(val));
        }
    },
    featured: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { timestamps: true });

export default Vehicle;
