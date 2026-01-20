const Report = require('../models/Report');
const path = require('path');

const Assignment = require('../models/Assignment');
const User = require('../models/User');

// Urgency Recognition keywords
const HIGH_PRIORITY_KEYWORDS = ['school', 'hospital', 'clinic', 'emergency', 'blind', 'accident'];

exports.submitReport = async (req, res) => {
    try {
        const { type, description, address, latitude, longitude } = req.body;
        const citizenId = req.user.id; // From authMiddleware
        let priority = 'Low';

        // Urgency Engine
        const lowerDesc = description.toLowerCase();
        const lowerAddr = address.toLowerCase();
        if (HIGH_PRIORITY_KEYWORDS.some(kw => lowerDesc.includes(kw) || lowerAddr.includes(kw))) {
            priority = 'High';
        }

        const imageURL = req.file ? `/uploads/${req.file.filename}` : null;

        const report = await Report.create({
            type,
            description,
            address,
            latitude,
            longitude,
            imageURL,
            priority,
            citizenId,
            status: 'Pending'
        });

        res.status(201).json(report);
    } catch (error) {
        res.status(500).json({ message: 'Error submitting report', error: error.message });
    }
};

exports.getAllReports = async (req, res) => {
    try {
        // Admin sees all
        const reports = await Report.findAll({
            include: ['citizen', 'worker'],
            order: [['createdAt', 'DESC']]
        });
        res.json(reports);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching reports', error: error.message });
    }
};

exports.getWorkerReports = async (req, res) => {
    try {
        const workerId = req.user.id;
        const reports = await Report.findAll({
            where: { workerId },
            include: ['citizen'],
            order: [['createdAt', 'DESC']]
        });
        res.json(reports);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching worker tasks', error: error.message });
    }
};

exports.getMyReports = async (req, res) => {
    try {
        const citizenId = req.user.id;
        const reports = await Report.findAll({
            where: { citizenId },
            include: ['worker'],
            order: [['createdAt', 'DESC']]
        });
        res.json(reports);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching your reports', error: error.message });
    }
};

exports.assignReport = async (req, res) => {
    try {
        const { reportId, workerId } = req.body;
        // Verify worker exists and is a worker
        const worker = await User.findOne({ where: { id: workerId, role: 'worker' } });
        if (!worker) return res.status(400).json({ message: 'Invalid worker selected' });

        const report = await Report.findByPk(reportId);
        if (!report) return res.status(404).json({ message: 'Report not found' });

        // Create Assignment record
        await Assignment.create({
            reportId,
            workerId
        });

        // Update Report
        report.workerId = workerId;
        report.status = 'Assigned';
        await report.save();

        res.json({ message: 'Worker assigned successfully', report });
    } catch (error) {
        res.status(500).json({ message: 'Error assigning worker', error: error.message });
    }
};

exports.resolveReport = async (req, res) => {
    try {
        const { reportId } = req.body;
        const workerId = req.user.id; // From auth

        const report = await Report.findOne({ where: { id: reportId, workerId } });
        if (!report) return res.status(404).json({ message: 'Report not found or not assigned to you' });

        report.status = 'Resolved';
        await report.save();

        res.json({ message: 'Report resolved', report });
    } catch (error) {
        res.status(500).json({ message: 'Error resolving report', error: error.message });
    }
};

exports.getAllWorkers = async (req, res) => {
    try {
        const workers = await User.findAll({ where: { role: 'worker' }, attributes: ['id', 'username'] });
        res.json(workers);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching workers', error: error.message });
    }
};
