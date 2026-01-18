const Issue = require('../models/Issue');

// @desc    Get all reports for the Admin dashboard
// @route   GET /api/admin/incidents
exports.getIncidents = async (req, res) => {
    try {
        // Fetch all issues from MongoDB and sort them by newest first
        const incidents = await Issue.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: incidents.length,
            data: incidents
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Assign an issue to a field technician
// @route   PUT /api/admin/assign/:id
exports.assignIncident = async (req, res) => {
    try {
        const { workerId, priority } = req.body;
        
        // Find the incident by ID and update its worker and status
        const updatedIssue = await Issue.findByIdAndUpdate(
            req.params.id,
            { 
                assignedTo: workerId, 
                status: 'Assigned',
                priority: priority || 'Medium' 
            },
            { new: true }
        );

        if (!updatedIssue) {
            return res.status(404).json({ success: false, message: "Incident not found" });
        }

        res.status(200).json({ success: true, data: updatedIssue });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};