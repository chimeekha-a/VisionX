const express = require('express');
const router = express.Router();
const Issue = require('../models/Issue');

// Get all reports for the Admin table
router.get('/reports', async (req, res) => {
    try {
        const reports = await Issue.find().sort({ createdAt: -1 });
        res.json(reports);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;