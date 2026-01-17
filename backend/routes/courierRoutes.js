const router = require('express').Router();
const controller = require('../controllers/courierController');

router.post('/' , controller.add);

module.exports = router;