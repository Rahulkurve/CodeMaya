const router = require('express').Router();
const { askQuestion } = require('../controllers/askController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, askQuestion);

module.exports = router;