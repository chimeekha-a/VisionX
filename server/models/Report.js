const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Report = sequelize.define('Report', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    type: {
        type: DataTypes.STRING, // Pothole, Water Leak, etc.
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false
    },
    latitude: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    longitude: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    imageURL: {
        type: DataTypes.STRING,
        allowNull: true
    },
    priority: {
        type: DataTypes.ENUM('Low', 'Medium', 'High'),
        defaultValue: 'Low'
    },
    status: {
        type: DataTypes.ENUM('Pending', 'Assigned', 'Resolved'),
        defaultValue: 'Pending'
    },
    citizenId: { // Foreign key for the citizen who reported it
        type: DataTypes.INTEGER,
        allowNull: false
    },
    workerId: { // Assigned worker
        type: DataTypes.INTEGER,
        allowNull: true
    }
});

module.exports = Report;
