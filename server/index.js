const express = require('express');
const cors = require('cors');
const path = require('path');
const sequelize = require('./config/database');
const User = require('./models/User');
const Report = require('./models/Report');
const Assignment = require('./models/Assignment');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Associations
User.hasMany(Report, { foreignKey: 'citizenId', as: 'postedReports' });
Report.belongsTo(User, { foreignKey: 'citizenId', as: 'citizen' });

User.hasMany(Report, { foreignKey: 'workerId', as: 'assignedTasks' });
Report.belongsTo(User, { foreignKey: 'workerId', as: 'worker' });

// Assignments Table associations (Many-to-Many through Assignment, or explicit)
Report.hasMany(Assignment, { foreignKey: 'reportId' });
Assignment.belongsTo(Report, { foreignKey: 'reportId' });
User.hasMany(Assignment, { foreignKey: 'workerId' }); // Assignment tracks who was assigned
Assignment.belongsTo(User, { foreignKey: 'workerId' });

// Routes (Placeholders for now)
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

// Database Sync & Server Start
sequelize.sync({ force: false }) // Set force: true to reset DB during dev if needed
    .then(() => {
        console.log('Database connected and synced');
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('Database connection error:', err);
    });
