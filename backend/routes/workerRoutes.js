const express = require('express');
const router = express.Router();
const Issue = require('../models/Issue');

// Get only "Pending" or "In Progress" tasks for Workers
router.get('/tasks', async (req, res) => {
    try {
        const tasks = await Issue.find({ status: { $ne: 'Completed' } });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
// Route to update task status (e.g., Pending -> In Progress -> Completed)
router.patch('/update-status/:id', async (req, res) => {
    try {
        const { status } = req.body;
        const updatedIssue = await Issue.findByIdAndUpdate(
            req.params.id, 
            { status }, 
            { new: true }
        );
        res.json({ success: true, data: updatedIssue });
    } catch (err) {
        res.status(500).json({ message: "Update failed" });
    }
});

module.exports = router;