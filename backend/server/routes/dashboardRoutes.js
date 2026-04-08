const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

// User routes
router.get('/users', dashboardController.getUsers);
router.get('/users/:id', dashboardController.getUserById);
router.post('/users', dashboardController.addUser);

// Sales routes
router.get('/sales/summary', dashboardController.getSalesSummary);
router.get('/sales/timeline', dashboardController.getSalesTimeline);
router.post('/sales', dashboardController.addSale);

// Dashboard stats
router.get('/dashboard/stats', dashboardController.getDashboardStats);

router.get('/sales', dashboardController.getAllSales);

// Health check
router.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is running',
        timestamp: new Date().toISOString()
    });
});

module.exports = router;