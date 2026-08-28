const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movie.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

router.get('/analytics', protect, restrictTo('admin'), movieController.getAnalytics);
router.get('/', movieController.getMovies);
router.get('/:id', movieController.getMovie);
router.post('/', protect, restrictTo('admin'), movieController.createMovie);
router.put('/:id', protect, restrictTo('admin'), movieController.updateMovie);
router.delete('/:id', protect, restrictTo('admin'), movieController.deleteMovie);
router.post('/:id/review', protect, movieController.addReview);

module.exports = router;
