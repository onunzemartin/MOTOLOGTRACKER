const express = require('express');
const router = express.Router();
const { registerRider, authRider } = require('../controllers/authController');

router.post('/register', registerRider);
router.post('/login', authRider);

module.exports = router;
