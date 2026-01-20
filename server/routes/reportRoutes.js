const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const authMiddleware = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');

// Multer config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// Routes
// Citizen
router.post('/submit', authMiddleware(['citizen']), upload.single('image'), reportController.submitReport);
router.get('/my-reports', authMiddleware(['citizen']), reportController.getMyReports);

// Admin
router.get('/all', authMiddleware(['admin']), reportController.getAllReports); // Admin view
router.post('/assign', authMiddleware(['admin']), reportController.assignReport);
router.get('/workers', authMiddleware(['admin']), reportController.getAllWorkers);

// Worker
router.get('/worker-tasks', authMiddleware(['worker']), reportController.getWorkerReports);
router.post('/resolve', authMiddleware(['worker']), reportController.resolveReport);

module.exports = router;
