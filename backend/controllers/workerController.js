const Issue = require('../models/Issue');

// @desc    Get all tasks assigned to the logged-in worker
// @route   GET /api/worker/tasks/:workerId
exports.getMyTasks = async (req, res) => {
    try {
        const tasks = await Issue.find({ assignedTo: req.params.workerId });
        res.status(200).json({ success: true, count: tasks.length, data: tasks });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Update Status (Matches "START WORK" & "COMPLETE WORK" buttons)
// @route   PUT /api/worker/status/:id
exports.updateStatus = async (req, res) => {
    try {
        const { status, technicianNote } = req.body;
        
        const updatedIssue = await Issue.findByIdAndUpdate(
            req.params.id,
            { 
                status: status, // e.g., 'In-Progress' or 'Fixed'
                technicianNote: technicianNote // From "Technician Notes" textarea
            },
            { new: true }
        );

        res.status(200).json({ success: true, data: updatedIssue });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};