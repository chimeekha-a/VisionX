const Issue = require('../models/Issue');

exports.submitReport = async (req, res) => {
  try {
    const { type, description, address, priority } = req.body;
    
    const newIssue = new Issue({
      type,
      description,
      address,
      priority,
      status: 'Pending'
    });

    await newIssue.save();
    res.status(201).json({ success: true, message: "Report saved to Database!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Database Error" });
  }
};