import User from './User.js';
import Vehicle from './Vehicle.js';
import Inquiry from './Inquiry.js';
import Favorite from './Favorite.js';

// Associations
User.hasMany(Inquiry, { foreignKey: 'userId' });
Inquiry.belongsTo(User, { foreignKey: 'userId' });

Vehicle.hasMany(Inquiry, { foreignKey: 'vehicleId' });
Inquiry.belongsTo(Vehicle, { foreignKey: 'vehicleId' });

User.hasMany(Favorite, { foreignKey: 'userId' });
Favorite.belongsTo(User, { foreignKey: 'userId' });

Vehicle.hasMany(Favorite, { foreignKey: 'vehicleId' });
Favorite.belongsTo(Vehicle, { foreignKey: 'vehicleId' });

export { User, Vehicle, Inquiry, Favorite };
