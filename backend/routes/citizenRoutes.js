const express = require('express');
const router = express.Router();
const { submitReport } = require('../controllers/citizenController');
router.post('/report', submitReport);
module.exports = router;