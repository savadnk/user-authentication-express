let express = require('express')
let router = express.Router();
let { registerUser, loginUser, getProfile } = require('../controllers/authController')
let authenticate = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', authenticate, getProfile)

module.exports = router;