const express = require('express');
const router = express.Router();
const {
  getAllRiders,
  getRiderById,
  updateRider,
  deleteRider,
  suspendRider,
  activateRider,
} = require('../controllers/riderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, admin, getAllRiders);
router
  .route('/:id')
  .get(protect, admin, getRiderById)
  .put(protect, admin, updateRider)
  .delete(protect, admin, deleteRider);
router.route('/:id/suspend').put(protect, admin, suspendRider);
router.route('/:id/activate').put(protect, admin, activateRider);

module.exports = router;
