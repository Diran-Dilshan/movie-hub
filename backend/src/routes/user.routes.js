const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

router.use(protect);

router.get('/watchlist', userController.getWatchlist);
router.post('/watchlist/:movieId', userController.addToWatchlist);
router.delete('/watchlist/:movieId', userController.removeFromWatchlist);
router.get('/notifications', userController.getNotifications);
router.put('/notifications/read', userController.markNotificationsRead);
router.get('/', restrictTo('admin'), userController.getAllUsers);

module.exports = router;
